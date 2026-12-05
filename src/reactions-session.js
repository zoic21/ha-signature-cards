// The session is shared by equivalent cards on the same connection. No DOM scan
// or entity subscription is needed to evaluate Home Assistant bus and Jinja rules.
const sent = Symbol("signature-reaction-dispatched");
export const reactionIsCurrent = Symbol("signature-reaction-is-current");
const isTemplate = (value) => /\{[\{%#]/.test(value);

export function createReactionsSession(
  connection,
  user,
  rules,
  win,
  onDispose,
) {
  const window = win;
  const Date = win.Date;
  const setTimeout = win.setTimeout.bind(win);
  const clearTimeout = win.clearTimeout.bind(win);
  const owners = new Set(),
    entries = [],
    idleEntries = [],
    subscriptions = new Map(),
    renders = new Set();
  const seconds = (value) => {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.min(n, 86400) * 1000 : 0;
  };
  const path = () =>
    window.location.pathname + window.location.search + window.location.hash;
  const truth = (value) =>
    value === true ||
    value === 1 ||
    ["true", "on", "yes", "1"].includes(String(value).trim().toLowerCase());
  const signal = (value) =>
    typeof value === "string"
      ? value.trim() || null
      : Number.isFinite(value)
        ? value
        : null;
  const match = (actual, expected) =>
    !expected ||
    Object.entries(expected).every(([key, value]) =>
      value && typeof value === "object" && !Array.isArray(value)
        ? match(actual?.[key], value)
        : JSON.stringify(actual?.[key]) === JSON.stringify(value),
    );
  const eventOptions = { capture: true, passive: true };
  let disposed = false,
    cleanup,
    lastActivity = Date.now(),
    suspension = false,
    activeReturn,
    activeOwner,
    idleNeedsRearm = false;
  const isLive = (owner) => {
    const host = owner.host;
    const currentHass = host.hass ?? owner.hass;
    const current = host._config ?? owner.config;
    return (
      host.isConnected &&
      !host.editMode &&
      !host.preview &&
      currentHass?.connection === connection &&
      currentHass?.user?.id === user &&
      !!currentHass?.user?.is_admin === owner.admin &&
      current?.reactions === owner.options
    );
  };
  const live = () => {
    if (activeOwner && isLive(activeOwner)) return activeOwner;
    activeOwner = undefined;
    for (const owner of owners)
      if (isLive(owner)) {
        activeOwner = owner;
        break;
      }
    return activeOwner;
  };
  const ready = () =>
    !disposed && !suspension && connection.connected !== false && !!live();
  const warn = (entry, message) => {
    if (entry.warning === message) return;
    entry.warning = message;
    win.console.warn(
      "Signature Reactions [règle " + entry.number + "]: " + message,
    );
  };
  const stopSubscription = (unsubscribe) => {
    if (unsubscribe) {
      try {
        Promise.resolve(unsubscribe()).catch(() => {});
      } catch {}
    }
  };
  const cancel = (entry) => {
    clearTimeout(entry.delayTimer);
    entry.delayTimer = undefined;
    entry.generation++;
    for (const render of [...renders])
      if (render.entry === entry) render.cancel();
  };
  const subscribe = (key, message, callback) => {
    let sub = subscriptions.get(key);
    if (!sub) {
      sub = { active: true, callbacks: new Set([callback]) };
      subscriptions.set(key, sub);
      Promise.resolve(
        connection.subscribeMessage((value) => {
          if (sub.active && !disposed)
            for (const fn of sub.callbacks) fn(value);
        }, message),
      )
        .then((unsubscribe) => {
          if (sub.active) sub.unsubscribe = unsubscribe;
          else stopSubscription(unsubscribe);
        })
        .catch(() => {
          if (!sub.active || disposed) return;
          for (const entry of entries)
            if (entry.subscription === key)
              warn(
                entry,
                "abonnement refusé ou indisponible ; vérifier la configuration et les droits.",
              );
        });
    }
    sub.callbacks.add(callback);
  };
  // PIN retains the private symbol when a protected action is replayed. A
  // cancelled prompt never reaches the bubbling listener, so it arms no return.
  const dispatched = (event) => {
    if (!event.defaultPrevented) event.detail?.[sent]?.();
  };
  const dispatch = (action, afterDispatch, stillValid) => {
    const owner = live();
    if (!ready() || !owner || !action?.action || action.action === "none")
      return;
    if (action.action === "navigate" && !navigatePath(action.navigation_path))
      return;
    const detail = {
      action: "tap",
      config: { entity: owner.config.entity, tap_action: action },
    };
    // A PIN prompt can outlive the triggering edge, route, or active card.
    const from = path();
    detail[reactionIsCurrent] = () => ready() && isLive(owner) && path() === from && (!stillValid || stillValid());
    if (afterDispatch) detail[sent] = afterDispatch;
    owner.host.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail,
      }),
    );
  };
  const hasTemplate = (value) =>
    typeof value === "string"
      ? isTemplate(value)
      : value &&
        typeof value === "object" &&
        Object.values(value).some(hasTemplate);
  const resolveAction = async (entry, config, generation, templated) => {
    if (!templated) return config;
    // Plain native action objects pay no template subscription cost. Templates
    // in action parameters are one-shot, only after this targeted rule fires.
    let failed = false;
    const data = entry.data;
    const visit = async (value) => {
      if (Array.isArray(value)) return Promise.all(value.map(visit));
      if (value && typeof value === "object")
        return Object.fromEntries(
          await Promise.all(
            Object.entries(value).map(async ([key, item]) => [
              key,
              await visit(item),
            ]),
          ),
        );
      if (typeof value !== "string" || !isTemplate(value)) return value;
      return new Promise((resolve) => {
        const render = { active: true, entry };
        renders.add(render);
        const finish = (result) => {
          if (!render.active) return;
          render.active = false;
          clearTimeout(render.timer);
          renders.delete(render);
          stopSubscription(render.unsubscribe);
          resolve(result);
        };
        render.cancel = () => {
          failed = true;
          finish(undefined);
        };
        render.timer = setTimeout(render.cancel, 10000);
        Promise.resolve(
          connection.subscribeMessage(
            (message) => {
              if (message?.error || !ready() || generation !== entry.generation)
                render.cancel();
              else finish(message?.result);
            },
            {
              type: "render_template",
              template: value,
              variables: { event: { data }, user_id: user },
              report_errors: true,
            },
          ),
        )
          .then((unsubscribe) => {
            if (render.active) render.unsubscribe = unsubscribe;
            else stopSubscription(unsubscribe);
          })
          .catch(render.cancel);
      });
    };
    const action = await visit(config);
    if (failed) {
      if (ready() && generation === entry.generation)
        warn(
          entry,
          "paramètre Jinja invalide ou indisponible ; action annulée.",
        );
      return null;
    }
    return action;
  };
  const stopReturn = () => {
    if (!activeReturn) return;
    clearTimeout(activeReturn.timer);
    activeReturn = null;
  };
  const scheduleIdle = () => {
    for (const entry of idleEntries) {
      if (activeReturn) {
        clearTimeout(entry.idleTimer);
        entry.idleTimer = undefined;
      }
      if (!entry.idleTimer && !entry.idleFired && !activeReturn && !disposed)
        entry.idleTimer = setTimeout(
          () => {
            entry.idleTimer = undefined;
            if (Date.now() < lastActivity + entry.idleAfter) {
              scheduleIdle();
              return;
            }
            if (ready()) {
              entry.idleFired = true;
              idleNeedsRearm = true;
              fire(entry, {});
            }
          },
          Math.max(0, lastActivity + entry.idleAfter - Date.now()),
        );
    }
  };
  const returnNow = () => {
    const saved = activeReturn;
    if (!saved || !ready()) return;
    stopReturn();
    if (!saved.expected || path() === saved.expected) {
      const generation = saved.entry.generation;
      dispatch(saved.action, undefined, () => saved.entry.generation === generation);
    }
    lastActivity = Date.now();
    scheduleIdle();
  };
  const navigatePath = (value) => {
    if (
      typeof value !== "string" ||
      !value ||
      !/^(\/|\?|#)/.test(value) ||
      value.startsWith("//")
    )
      return null;
    try {
      const url = new URL(value, window.location.href);
      return url.origin === window.location.origin
        ? url.pathname + url.search + url.hash
        : null;
    } catch {
      return null;
    }
  };
  const run = async (entry) => {
    if (!ready()) return;
    const { rule } = entry;
    const generation = entry.generation;
    const action = await resolveAction(
      entry,
      rule.action,
      generation,
      entry.actionTemplate,
    );
    const returning = entry.returnAfter || rule.return_on_false;
    const customReturn =
      returning && (rule.return_mode === "action" || !!rule.return_action);
    const explicitReturn = customReturn
      ? await resolveAction(
          entry,
          rule.return_action,
          generation,
          entry.returnTemplate,
        )
      : null;
    if (
      !ready() ||
      generation !== entry.generation ||
      !action ||
      (customReturn && !explicitReturn)
    )
      return;
    const target =
      action.action === "navigate"
        ? navigatePath(action.navigation_path)
        : null;
    if (action.action === "navigate" && !target) {
      warn(entry, "destination interne invalide.");
      return;
    }
    const origin = returning
      ? activeReturn?.entry === entry
        ? activeReturn.origin
        : path()
      : undefined;
    const duration = entry.returnAfter;
    const stillCurrent = () => generation === entry.generation;
    if (!returning) {
      dispatch(action, undefined, stillCurrent);
      lastActivity = Date.now();
      scheduleIdle();
      return;
    }
    let acknowledged = false;
    dispatch(action, () => {
      if (acknowledged || !ready() || generation !== entry.generation) return;
      acknowledged = true;
      if (!target && !customReturn) {
        warn(entry, "le retour précédent nécessite une action de navigation.");
        return;
      }
      const returnAction = customReturn
        ? explicitReturn
        : {
            action: "navigate",
            navigation_path: origin,
            navigation_replace: true,
          };
      stopReturn();
      activeReturn = {
        entry,
        origin,
        expected: target,
        action: returnAction,
        deadline: duration ? Date.now() + duration : 0,
      };
      if (duration) activeReturn.timer = setTimeout(returnNow, duration);
      lastActivity = Date.now();
      scheduleIdle();
    }, stillCurrent);
  };
  const fire = (entry, data) => {
    if (!ready()) return;
    cancel(entry);
    entry.data = data;
    const generation = entry.generation;
    const delay = entry.delay;
    if (delay)
      entry.delayTimer = setTimeout(() => {
        if (entry.generation === generation) run(entry);
      }, delay);
    else run(entry);
  };
  const templateResult = (entry, message) => {
    if (message?.error) {
      cancel(entry);
      entry.seeded = false;
      entry.initial = false;
      warn(entry, "template invalide ; aucune action exécutée.");
      return;
    }
    const current = entry.onChange
      ? signal(message?.result)
      : truth(message?.result);
    const active = current !== null && current !== false;
    const previous = entry.value,
      seeded = entry.seeded;
    const initial = entry.initial !== false;
    entry.initial = false;
    // Keep the last signal through a temporary unavailable result.
    if (active || !entry.onChange) entry.value = current;
    entry.seeded = true;
    if (!ready()) return;
    if (
      active &&
      (seeded
        ? current !== previous
        : initial && entry.rule.fire_on_load === true)
    )
      fire(entry, {});
    if (!active) {
      cancel(entry);
      if (entry.rule.return_on_false && activeReturn?.entry === entry)
        returnNow();
    }
  };
  const handleRoute = () => {
    if (!ready()) return;
    if (activeReturn?.expected && path() !== activeReturn.expected) {
      stopReturn(); // Leaving manually must never pull the user back later.
      lastActivity = Date.now();
      scheduleIdle();
    }
  };
  const activity = (event) => {
    // Synthetic rendering and navigation are not human activity.
    if (event.isTrusted === false || !ready()) return;
    lastActivity = Date.now();
    // Input updates only a timestamp. A running timeout rechecks its deadline;
    // pointermove/scroll never create one new timer for every animation frame.
    if (idleNeedsRearm) {
      idleNeedsRearm = false;
      for (const entry of idleEntries) entry.idleFired = false;
      scheduleIdle();
    }
  };
  const onDisconnect = () => {
    suspension = true;
    for (const entry of entries) {
      entry.seeded = false;
      entry.initial = false;
      cancel(entry);
    }
  };
  const onReady = () => {
    suspension = false;
    for (const entry of entries) entry.seeded = false;
    if (activeReturn?.deadline) {
      clearTimeout(activeReturn.timer);
      activeReturn.timer = setTimeout(
        returnNow,
        Math.max(0, activeReturn.deadline - Date.now()),
      );
    }
    lastActivity = Date.now();
    scheduleIdle();
  };
  const inputs = [
    "pointerdown",
    "pointermove",
    "keydown",
    "touchstart",
    "touchmove",
    "wheel",
    "scroll",
  ];
  const session = {
    add(owner) {
      clearTimeout(cleanup);
      owners.add(owner);
      if (watchRoute) owner.host.addEventListener("hass-action", dispatched);
      if (activeReturn?.deadline && activeReturn.deadline <= Date.now()) {
        clearTimeout(activeReturn.timer);
        activeReturn.timer = setTimeout(returnNow, 0);
      }
      if (!activeReturn) scheduleIdle();
    },
    remove(owner, immediate) {
      owners.delete(owner);
      if (watchRoute) owner.host.removeEventListener("hass-action", dispatched);
      if (activeOwner === owner) activeOwner = undefined;
      if (!owners.size) {
        clearTimeout(cleanup);
        if (immediate) session.dispose();
        else cleanup = setTimeout(() => session.dispose(), 20000);
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      clearTimeout(cleanup);
      stopReturn();
      for (const entry of entries) {
        cancel(entry);
        clearTimeout(entry.idleTimer);
      }
      for (const sub of subscriptions.values()) {
        sub.active = false;
        stopSubscription(sub.unsubscribe);
      }
      for (const render of [...renders]) render.cancel();
      if (idleEntries.length)
        for (const name of inputs)
          window.removeEventListener(name, activity, eventOptions);
      if (watchRoute) {
        window.removeEventListener("location-changed", handleRoute);
        window.removeEventListener("popstate", handleRoute);
        window.removeEventListener("hashchange", handleRoute);
      }
      connection.removeEventListener?.("disconnected", onDisconnect);
      connection.removeEventListener?.("ready", onReady);
      for (const owner of owners)
        owner.host.removeEventListener("hass-action", dispatched);
      owners.clear();
      activeOwner = undefined;
      onDispose();
    },
  };
  for (const rule of rules) {
    const idleAfter = rule.trigger === "idle" ? seconds(rule.seconds) : 0;
    const entry = {
      rule,
      number: entries.length + 1,
      generation: 0,
      seeded: false,
      onChange: rule.on_change === true,
      delay: seconds(rule.delay),
      returnAfter: seconds(rule.return_after),
      idleAfter,
      actionTemplate: hasTemplate(rule.action),
      returnTemplate: hasTemplate(rule.return_action),
    };
    entries.push(entry);
    if (rule.trigger === "idle") idleEntries.push(entry);
  }
  const watchRoute = entries.some(
    (entry) => entry.returnAfter || entry.rule.return_on_false,
  );
  let started = false;
  session.start = (owner) => {
    if (disposed || started) return;
    if (owner.hass.user?.id !== user) {
      session.dispose();
      return;
    }
    started = true;
    for (const entry of entries) {
      if (entry.rule.trigger === "idle") continue;
      if (entry.rule.trigger === "template") {
        if (
          typeof entry.rule.template !== "string" ||
          !entry.rule.template.trim()
        )
          continue;
        entry.subscription = "template:" + entry.rule.template;
        subscribe(
          entry.subscription,
          {
            type: "render_template",
            template: entry.rule.template,
            variables: { user_id: user },
            report_errors: true,
          },
          (message) => templateResult(entry, message),
        );
        continue;
      }
      // No forbidden request, even once, from a limited user's session.
      if (!owner.hass.user?.is_admin) continue;
      entry.subscription = "event:" + entry.rule.event_type;
      subscribe(
        entry.subscription,
        { type: "subscribe_events", event_type: entry.rule.event_type },
        (event) => {
          if (
            ready() &&
            live()?.hass.user?.is_admin &&
            match(event?.data, entry.rule.event_data)
          )
            fire(entry, event.data || {});
        },
      );
    }
  };
  if (idleEntries.length)
    for (const name of inputs)
      window.addEventListener(name, activity, eventOptions);
  if (watchRoute) {
    window.addEventListener("location-changed", handleRoute);
    window.addEventListener("popstate", handleRoute);
    window.addEventListener("hashchange", handleRoute);
  }
  connection.addEventListener?.("disconnected", onDisconnect);
  connection.addEventListener?.("ready", onReady);
  return session;
}
