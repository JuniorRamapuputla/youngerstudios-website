var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/data/packs.json
var packs_default = [
  {
    slug: "bujwa-stena-flp",
    title: "Bujwa Stena FLP",
    artist: "Nandipha808",
    type: "FLP",
    released: "2026-12-07",
    bpm: 113,
    original: false,
    youtube: "",
    drive: "",
    contents: [
      {
        name: "FL Studio project",
        files: 1,
        subfolders: []
      },
      {
        name: "WAV",
        files: 41,
        subfolders: []
      }
    ],
    totalFiles: 42,
    sizeMB: 24.5
  },
  {
    slug: "energy-sample-pack",
    title: "Energy Sample Pack",
    artist: "Nandipha808",
    type: "Sample Pack",
    released: "2026-12-07",
    bpm: 113,
    original: true,
    youtube: "",
    drive: "",
    contents: [
      {
        name: "808",
        files: 8,
        subfolders: []
      },
      {
        name: "Drum Loops",
        files: 9,
        subfolders: []
      },
      {
        name: "Drums",
        files: 37,
        subfolders: [
          "Cymbal",
          "Perc",
          "Shaker",
          "Snare"
        ]
      },
      {
        name: "FX",
        files: 11,
        subfolders: []
      },
      {
        name: "MIDI",
        files: 139,
        subfolders: [
          "Midi Pack 1",
          "Midi Pack 2",
          "Midi Pack 3",
          "Midi Pack 4",
          "Midi Pack 5"
        ]
      },
      {
        name: "One Shots",
        files: 63,
        subfolders: [
          "[YNG[ Bass",
          "Instruments",
          "Logdrum"
        ]
      },
      {
        name: "Presets",
        files: 7,
        subfolders: []
      },
      {
        name: "Projects",
        files: 4,
        subfolders: []
      },
      {
        name: "Vocals",
        files: 14,
        subfolders: []
      },
      {
        name: "Vox",
        files: 30,
        subfolders: []
      }
    ],
    totalFiles: 322,
    sizeMB: 270.9
  },
  {
    slug: "hector-crime-flp",
    title: "Hector Crime FLP",
    artist: "Nandipha808",
    type: "FLP",
    released: "2026-12-07",
    bpm: 113,
    original: false,
    youtube: "",
    drive: "",
    contents: [
      {
        name: "FL Studio project",
        files: 1,
        subfolders: []
      },
      {
        name: "WAV",
        files: 9,
        subfolders: []
      },
      {
        name: "WV",
        files: 1,
        subfolders: []
      }
    ],
    totalFiles: 11,
    sizeMB: 7
  },
  {
    slug: "gone-kanje-flp",
    title: "Gone Kanje FLP",
    artist: "Scotts Maphuma",
    type: "FLP",
    released: "2026-12-07",
    bpm: 113,
    original: false,
    youtube: "https://youtu.be/fn15zQClh1I",
    drive: "https://drive.google.com/file/d/1ozgNo-Qv7hSX1VChFGrBoehagS55F_Hx/view",
    contents: [
      {
        name: "FL Studio project",
        files: 1,
        subfolders: []
      },
      {
        name: "MP3",
        files: 1,
        subfolders: []
      },
      {
        name: "WAV",
        files: 21,
        subfolders: []
      }
    ],
    totalFiles: 23,
    sizeMB: 104.9
  },
  {
    slug: "lets-go-brother-sample-pack",
    title: "Lets Go Brother Sample Pack",
    artist: "Skroef28",
    type: "Sample Pack",
    released: "2026-12-07",
    bpm: 113,
    original: true,
    youtube: "https://youtu.be/awkdiV4p_2Q",
    drive: "https://drive.google.com/file/d/1Fk3GjGNRFXMu-hXLd6skH9n27t-bU3I9/view?usp=sharing",
    contents: [
      {
        name: "Drum Loops",
        files: 5,
        subfolders: []
      },
      {
        name: "Drums",
        files: 12,
        subfolders: []
      },
      {
        name: "FX",
        files: 12,
        subfolders: []
      },
      {
        name: "MIDI",
        files: 49,
        subfolders: [
          "Bass",
          "Chords",
          "Drums",
          "Freestyles",
          "Leads"
        ]
      },
      {
        name: "Presets",
        files: 43,
        subfolders: [
          "Bass",
          "Lead",
          "Pad",
          "Piano",
          "Strings"
        ]
      },
      {
        name: "Projects",
        files: 4,
        subfolders: []
      }
    ],
    totalFiles: 125,
    sizeMB: 91.6
  },
  {
    slug: "various-vocals",
    title: "Various Vocals",
    artist: "Various artists",
    type: "Vocal Pack",
    released: "2026-12-07",
    bpm: 112,
    original: false,
    youtube: "",
    drive: "",
    contents: [
      {
        name: "Vocals",
        files: 34,
        subfolders: []
      },
      {
        name: "Vox",
        files: 15,
        subfolders: []
      }
    ],
    totalFiles: 49,
    sizeMB: 163.7
  },
  {
    slug: "zama-zama-flp",
    title: "Zama Zama FLP",
    artist: "Vigro Deep",
    type: "FLP",
    released: "2026-12-07",
    bpm: 113,
    original: false,
    youtube: "",
    drive: "",
    contents: [
      {
        name: "FL Studio project",
        files: 1,
        subfolders: []
      },
      {
        name: "WAV",
        files: 25,
        subfolders: []
      }
    ],
    totalFiles: 26,
    sizeMB: 38.6
  }
];

// worker/index.ts
var BOTS = /bot|crawl|spider|preview|whatsapp|facebookexternalhit|telegram|discord|slurp/i;
function isBot(request) {
  return BOTS.test(request.headers.get("user-agent") ?? "");
}
__name(isBot, "isBot");
function findPack(slug) {
  return packs_default.find((p) => p.slug === slug);
}
__name(findPack, "findPack");
function json(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
__name(json, "json");
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const dl = url.pathname.match(/^\/download\/([a-z0-9-]+)\/?$/);
    if (dl) {
      const pack = findPack(dl[1]);
      if (!pack || !pack.drive) return new Response("Pack not found", { status: 404 });
      if (!isBot(request)) {
        ctx.waitUntil(
          env.DB.prepare(
            `INSERT INTO pack_stats (slug, downloads) VALUES (?1, 1)
             ON CONFLICT(slug) DO UPDATE SET downloads = downloads + 1`
          ).bind(pack.slug).run()
          // bind = value sent separately → no SQL injection
        );
      }
      return Response.redirect(pack.drive, 302);
    }
    const st = url.pathname.match(/^\/api\/stats\/([a-z0-9-]+)$/);
    if (st) {
      const pack = findPack(st[1]);
      if (!pack) return json({ error: "not found" }, 404);
      if (request.method !== "GET" && request.method !== "POST") {
        return json({ error: "method not allowed" }, 405);
      }
      if (request.method === "POST" && !isBot(request)) {
        const origin = request.headers.get("Origin");
        if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
        const row2 = await env.DB.prepare(
          `INSERT INTO pack_stats (slug, views) VALUES (?1, 1)
           ON CONFLICT(slug) DO UPDATE SET views = views + 1
           RETURNING views, downloads`
        ).bind(pack.slug).first();
        return json(row2);
      }
      const row = await env.DB.prepare(
        "SELECT views, downloads FROM pack_stats WHERE slug = ?1"
      ).bind(pack.slug).first();
      return json(row ?? { views: 0, downloads: 0 });
    }
    return env.ASSETS.fetch(request);
  }
};

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-JrbVG4/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-JrbVG4/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
