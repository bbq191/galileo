# 依赖许可证事实清单

本文件按当前 `package-lock.json` 与当前环境的安装结果列出依赖声明的 `license`。
已安装的包读取其 `package.json` 的 `license` 字段（旧式 `licenses` 数组也按声明计）；当前环境没有装上的可选包改用
`package-lock.json` 里的 `license` 字段；两边都没有可用声明时才记为「未知」。
它不是 Galileo 的项目许可证，不授予任何开源许可，也不表示这些许可证彼此兼容或可以发布。

依赖条目：1153（`package-lock.json` 中的 `node_modules` 条目）。当前环境已安装 1058 个，未安装 95 个。
其中 1153 个条目带 integrity 字段；`npm ci` 会按这些哈希安装，这不等于签名来源证明。

## 按声明分组

| 声明 | 数量 |
| --- | ---: |
| MIT | 892 |
| Apache-2.0 | 114 |
| ISC | 69 |
| BSD-3-Clause | 21 |
| BSD-2-Clause | 13 |
| LGPL-3.0-or-later | 10 |
| BlueOak-1.0.0 | 9 |
| Unlicense | 4 |
| (MIT OR CC0-1.0) | 3 |
| Apache-2.0 AND LGPL-3.0-or-later | 3 |
| 0BSD | 2 |
| CC0-1.0 | 2 |
| (MIT AND BSD-3-Clause) | 1 |
| (MIT OR Apache-2.0) | 1 |
| (MPL-2.0 OR Apache-2.0) | 1 |
| Apache-2.0 AND LGPL-3.0-or-later AND MIT | 1 |
| CC-BY-4.0 | 1 |
| EPL-2.0 | 1 |
| LGPL-2.1-or-later | 1 |
| MIT and ISC | 1 |
| MIT-0 | 1 |
| MPL-2.0 | 1 |
| Python-2.0 | 1 |

## 条目

| 包 | 版本 | 声明 | 备注 |
| --- | --- | --- | --- |
| `sha.js` | 2.4.12 | (MIT AND BSD-3-Clause) |  |
| `btoa` | 1.2.1 | (MIT OR Apache-2.0) |  |
| `ansi-escapes/node_modules/type-fest` | 0.21.3 | (MIT OR CC0-1.0) |  |
| `ts-jest/node_modules/type-fest` | 4.41.0 | (MIT OR CC0-1.0) |  |
| `type-fest` | 0.20.2 | (MIT OR CC0-1.0) |  |
| `dompurify` | 3.4.17 | (MPL-2.0 OR Apache-2.0) |  |
| `tslib` | 2.8.1 | 0BSD |  |
| `tsyringe/node_modules/tslib` | 1.14.1 | 0BSD |  |
| `@electric-sql/pglite` | 0.4.3 | Apache-2.0 |  |
| `@electric-sql/pglite-socket` | 0.1.3 | Apache-2.0 |  |
| `@electric-sql/pglite-tools` | 0.3.3 | Apache-2.0 |  |
| `@eslint/config-array` | 0.23.5 | Apache-2.0 |  |
| `@eslint/config-helpers` | 0.7.0 | Apache-2.0 |  |
| `@eslint/core` | 1.2.1 | Apache-2.0 |  |
| `@eslint/object-schema` | 3.0.5 | Apache-2.0 |  |
| `@eslint/plugin-kit` | 0.7.3 | Apache-2.0 |  |
| `@humanfs/core` | 0.19.2 | Apache-2.0 |  |
| `@humanfs/node` | 0.16.8 | Apache-2.0 |  |
| `@humanfs/types` | 0.15.0 | Apache-2.0 |  |
| `@humanwhocodes/module-importer` | 1.0.1 | Apache-2.0 |  |
| `@humanwhocodes/retry` | 0.4.3 | Apache-2.0 |  |
| `@img/sharp-darwin-arm64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-darwin-x64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-freebsd-wasm32` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linux-arm` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linux-arm64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linux-ppc64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linux-riscv64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linux-s390x` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linux-x64` | 0.35.5 | Apache-2.0 |  |
| `@img/sharp-linuxmusl-arm64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-linuxmusl-x64` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@img/sharp-webcontainers-wasm32` | 0.35.5 | Apache-2.0 | 当前平台未安装 |
| `@prisma/adapter-mariadb` | 7.10.1 | Apache-2.0 |  |
| `@prisma/client` | 7.10.1 | Apache-2.0 |  |
| `@prisma/client-runtime-utils` | 7.10.1 | Apache-2.0 |  |
| `@prisma/config` | 7.10.1 | Apache-2.0 |  |
| `@prisma/debug` | 7.10.1 | Apache-2.0 |  |
| `@prisma/driver-adapter-utils` | 7.10.1 | Apache-2.0 |  |
| `@prisma/engines` | 7.10.1 | Apache-2.0 |  |
| `@prisma/engines-version` | 8.1.0-1.d1b3f377ca835d73fd50954a5e22128b9ebdd6b8 | Apache-2.0 |  |
| `@prisma/engines/node_modules/@prisma/get-platform` | 7.10.1 | Apache-2.0 |  |
| `@prisma/fetch-engine` | 7.10.1 | Apache-2.0 |  |
| `@prisma/fetch-engine/node_modules/@prisma/get-platform` | 7.10.1 | Apache-2.0 |  |
| `@prisma/get-platform` | 7.2.0 | Apache-2.0 |  |
| `@prisma/get-platform/node_modules/@prisma/debug` | 7.2.0 | Apache-2.0 |  |
| `@prisma/query-plan-executor` | 7.2.0 | Apache-2.0 |  |
| `@prisma/streams-local` | 0.1.11 | Apache-2.0 |  |
| `@prisma/studio-core` | 0.33.0 | Apache-2.0 |  |
| `@scarf/scarf` | 1.4.0 | Apache-2.0 |  |
| `@swagger-api/apidom-ast` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-core` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-error` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-json-pointer` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-a2a-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-api-design-systems` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-arazzo-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-asyncapi-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-asyncapi-3` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-json-schema-2019-09` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-json-schema-2020-12` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-json-schema-draft-4` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-json-schema-draft-6` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-json-schema-draft-7` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-openapi-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-openapi-3-0` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-openapi-3-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-ns-openapi-3-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-a2a-json-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-a2a-yaml-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-api-design-systems-json` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-api-design-systems-yaml` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-arazzo-json-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-arazzo-yaml-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-asyncapi-json-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-asyncapi-json-3` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-asyncapi-yaml-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-asyncapi-yaml-3` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-json` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-json-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-json-3-0` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-json-3-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-json-3-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-yaml-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-yaml-3-0` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-yaml-3-1` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-openapi-yaml-3-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-parser-adapter-yaml-1-2` | 1.12.1 | Apache-2.0 |  |
| `@swagger-api/apidom-reference` | 1.12.1 | Apache-2.0 |  |
| `@swaggerexpert/cookie` | 2.0.2 | Apache-2.0 |  |
| `@swaggerexpert/json-pointer` | 2.10.2 | Apache-2.0 |  |
| `@swc/helpers` | 0.5.23 | Apache-2.0 |  |
| `@testing-library/dom/node_modules/aria-query` | 5.3.0 | Apache-2.0 |  |
| `@typescript-eslint/visitor-keys/node_modules/eslint-visitor-keys` | 5.0.1 | Apache-2.0 |  |
| `aria-query` | 5.3.2 | Apache-2.0 |  |
| `axobject-query` | 4.1.0 | Apache-2.0 |  |
| `baseline-browser-mapping` | 2.11.30 | Apache-2.0 |  |
| `bser` | 2.1.1 | Apache-2.0 |  |
| `cluster-key-slot` | 1.1.2 | Apache-2.0 |  |
| `denque` | 2.1.0 | Apache-2.0 |  |
| `detect-libc` | 2.1.2 | Apache-2.0 |  |
| `didyoumean` | 1.2.2 | Apache-2.0 |  |
| `doctrine` | 2.1.0 | Apache-2.0 |  |
| `eslint-visitor-keys` | 3.4.3 | Apache-2.0 |  |
| `eslint/node_modules/eslint-visitor-keys` | 5.0.1 | Apache-2.0 |  |
| `espree/node_modules/eslint-visitor-keys` | 5.0.1 | Apache-2.0 |  |
| `fb-watchman` | 2.0.2 | Apache-2.0 |  |
| `human-signals` | 2.1.0 | Apache-2.0 |  |
| `long` | 5.3.2 | Apache-2.0 |  |
| `node-sql-parser` | 5.3.13 | Apache-2.0 |  |
| `openapi-path-templating` | 2.2.1 | Apache-2.0 |  |
| `openapi-server-url-templating` | 1.3.0 | Apache-2.0 |  |
| `prisma` | 7.10.1 | Apache-2.0 |  |
| `reflect-metadata` | 0.2.2 | Apache-2.0 |  |
| `sharp` | 0.35.5 | Apache-2.0 |  |
| `short-unique-id` | 5.3.2 | Apache-2.0 |  |
| `swagger-client` | 3.38.4 | Apache-2.0 |  |
| `swagger-ui-react` | 5.34.0 | Apache-2.0 |  |
| `ts-interface-checker` | 0.1.13 | Apache-2.0 |  |
| `ts-toolbelt` | 9.6.0 | Apache-2.0 |  |
| `typescript` | 5.9.3 | Apache-2.0 |  |
| `xml-name-validator` | 5.0.0 | Apache-2.0 |  |
| `@img/sharp-win32-arm64` | 0.35.5 | Apache-2.0 AND LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-win32-ia32` | 0.35.5 | Apache-2.0 AND LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-win32-x64` | 0.35.5 | Apache-2.0 AND LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-wasm32` | 0.35.5 | Apache-2.0 AND LGPL-3.0-or-later AND MIT | 当前平台未安装 |
| `apg-lite` | 1.0.5 | BSD-2-Clause |  |
| `damerau-levenshtein` | 1.0.8 | BSD-2-Clause |  |
| `dotenv` | 17.4.2 | BSD-2-Clause |  |
| `entities` | 6.0.1 | BSD-2-Clause |  |
| `eslint-scope` | 9.1.2 | BSD-2-Clause |  |
| `espree` | 11.2.0 | BSD-2-Clause |  |
| `esprima` | 4.0.1 | BSD-2-Clause |  |
| `esrecurse` | 4.3.0 | BSD-2-Clause |  |
| `estraverse` | 5.3.0 | BSD-2-Clause |  |
| `esutils` | 2.0.3 | BSD-2-Clause |  |
| `uglify-js` | 3.19.3 | BSD-2-Clause |  |
| `uri-js` | 4.4.1 | BSD-2-Clause |  |
| `webidl-conversions` | 7.0.0 | BSD-2-Clause |  |
| `@sinonjs/commons` | 3.0.1 | BSD-3-Clause |  |
| `@sinonjs/fake-timers` | 15.4.0 | BSD-3-Clause |  |
| `babel-plugin-istanbul` | 8.0.2 | BSD-3-Clause |  |
| `d3-ease` | 3.0.1 | BSD-3-Clause |  |
| `deepmerge-ts` | 8.0.2 | BSD-3-Clause |  |
| `esquery` | 1.7.0 | BSD-3-Clause |  |
| `fast-uri` | 3.1.9 | BSD-3-Clause |  |
| `highlight.js` | 10.7.3 | BSD-3-Clause |  |
| `ieee754` | 1.2.1 | BSD-3-Clause |  |
| `istanbul-lib-coverage` | 3.2.2 | BSD-3-Clause |  |
| `istanbul-lib-instrument` | 6.0.3 | BSD-3-Clause |  |
| `istanbul-lib-report` | 3.0.1 | BSD-3-Clause |  |
| `istanbul-lib-source-maps` | 5.0.6 | BSD-3-Clause |  |
| `istanbul-reports` | 3.2.0 | BSD-3-Clause |  |
| `qs` | 6.16.1 | BSD-3-Clause |  |
| `ramda-adjunct` | 5.1.0 | BSD-3-Clause |  |
| `secure-json-parse` | 4.1.0 | BSD-3-Clause |  |
| `source-map` | 0.6.1 | BSD-3-Clause |  |
| `source-map-js` | 1.2.2 | BSD-3-Clause |  |
| `sprintf-js` | 1.0.3 | BSD-3-Clause |  |
| `tough-cookie` | 5.1.2 | BSD-3-Clause |  |
| `glob` | 13.0.6 | BlueOak-1.0.0 |  |
| `glob/node_modules/lru-cache` | 11.5.3 | BlueOak-1.0.0 |  |
| `glob/node_modules/path-scurry` | 2.0.2 | BlueOak-1.0.0 |  |
| `mariadb/node_modules/lru-cache` | 11.5.3 | BlueOak-1.0.0 |  |
| `minimatch` | 10.2.6 | BlueOak-1.0.0 |  |
| `minipass` | 7.1.3 | BlueOak-1.0.0 |  |
| `package-json-from-dist` | 1.0.1 | BlueOak-1.0.0 |  |
| `path-scurry` | 1.11.1 | BlueOak-1.0.0 |  |
| `test-exclude/node_modules/jackspeak` | 3.4.3 | BlueOak-1.0.0 |  |
| `caniuse-lite` | 1.0.30001817 | CC-BY-4.0 |  |
| `highlightjs-vue` | 1.0.0 | CC0-1.0 |  |
| `language-subtag-registry` | 0.3.23 | CC0-1.0 |  |
| `elkjs` | 0.11.1 | EPL-2.0 |  |
| `@asamuzakjp/css-color/node_modules/lru-cache` | 10.4.3 | ISC |  |
| `@babel/core/node_modules/semver` | 6.3.1 | ISC |  |
| `@babel/helper-compilation-targets/node_modules/semver` | 6.3.1 | ISC |  |
| `@isaacs/cliui` | 8.0.2 | ISC |  |
| `@istanbuljs/load-nyc-config` | 1.1.0 | ISC |  |
| `@next/eslint-plugin-next/node_modules/glob-parent` | 5.1.2 | ISC |  |
| `@prisma/dev` | 0.24.17 | ISC |  |
| `@ungap/structured-clone` | 1.3.0 | ISC |  |
| `@visx/vendor/node_modules/d3-array` | 3.2.1 | ISC |  |
| `anymatch` | 3.1.3 | ISC |  |
| `cliui` | 8.0.1 | ISC |  |
| `d3-array` | 3.2.4 | ISC |  |
| `d3-color` | 3.1.0 | ISC |  |
| `d3-delaunay` | 6.0.2 | ISC |  |
| `d3-dispatch` | 3.0.1 | ISC |  |
| `d3-drag` | 3.0.0 | ISC |  |
| `d3-format` | 3.1.0 | ISC |  |
| `d3-geo` | 3.1.0 | ISC |  |
| `d3-interpolate` | 3.0.1 | ISC |  |
| `d3-path` | 3.1.0 | ISC |  |
| `d3-scale` | 4.0.2 | ISC |  |
| `d3-selection` | 3.0.0 | ISC |  |
| `d3-shape` | 3.2.0 | ISC |  |
| `d3-time` | 3.1.0 | ISC |  |
| `d3-time-format` | 4.1.0 | ISC |  |
| `d3-timer` | 3.0.1 | ISC |  |
| `d3-transition` | 3.0.1 | ISC |  |
| `d3-zoom` | 3.0.0 | ISC |  |
| `delaunator` | 5.1.0 | ISC |  |
| `electron-to-chromium` | 1.5.460 | ISC |  |
| `eslint-config-next/node_modules/eslint-import-resolver-typescript` | 3.10.1 | ISC |  |
| `eslint-config-next/node_modules/minimatch` | 3.1.5 | ISC |  |
| `eslint-config-next/node_modules/semver` | 6.3.1 | ISC |  |
| `execa/node_modules/signal-exit` | 3.0.7 | ISC |  |
| `fast-glob/node_modules/glob-parent` | 5.1.2 | ISC |  |
| `fastq` | 1.19.1 | ISC |  |
| `flatted` | 3.4.4 | ISC |  |
| `foreground-child` | 3.3.1 | ISC |  |
| `get-caller-file` | 2.0.5 | ISC |  |
| `glob-parent` | 6.0.2 | ISC |  |
| `graceful-fs` | 4.2.11 | ISC |  |
| `inherits` | 2.0.4 | ISC |  |
| `internmap` | 2.0.3 | ISC |  |
| `isexe` | 2.0.0 | ISC |  |
| `lru-cache` | 5.1.1 | ISC |  |
| `make-error` | 1.3.6 | ISC |  |
| `node-cron` | 4.2.1 | ISC |  |
| `node-exports-info/node_modules/semver` | 6.3.1 | ISC |  |
| `once` | 1.4.0 | ISC |  |
| `path-scurry/node_modules/lru-cache` | 10.4.3 | ISC |  |
| `picocolors` | 1.1.1 | ISC |  |
| `proper-lockfile/node_modules/signal-exit` | 3.0.7 | ISC |  |
| `rate-limiter-flexible` | 8.3.0 | ISC |  |
| `saxes` | 6.0.0 | ISC |  |
| `semver` | 7.8.5 | ISC |  |
| `signal-exit` | 4.1.0 | ISC |  |
| `split2` | 4.2.0 | ISC |  |
| `tailwindcss/node_modules/chokidar/node_modules/glob-parent` | 5.1.2 | ISC |  |
| `test-exclude` | 7.0.2 | ISC |  |
| `test-exclude/node_modules/glob` | 10.5.0 | ISC |  |
| `test-exclude/node_modules/glob/node_modules/minimatch` | 9.0.9 | ISC |  |
| `v8-to-istanbul` | 9.3.0 | ISC |  |
| `which` | 2.0.2 | ISC |  |
| `wrappy` | 1.0.2 | ISC |  |
| `write-file-atomic` | 5.0.1 | ISC |  |
| `y18n` | 5.0.8 | ISC |  |
| `yallist` | 3.1.1 | ISC |  |
| `yaml` | 2.9.1 | ISC |  |
| `yargs-parser` | 21.1.1 | ISC |  |
| `mariadb` | 3.5.4 | LGPL-2.1-or-later |  |
| `@img/sharp-libvips-darwin-arm64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-darwin-x64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linux-arm` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linux-arm64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linux-ppc64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linux-riscv64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linux-s390x` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linux-x64` | 1.3.4 | LGPL-3.0-or-later |  |
| `@img/sharp-libvips-linuxmusl-arm64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@img/sharp-libvips-linuxmusl-x64` | 1.3.4 | LGPL-3.0-or-later | 当前平台未安装 |
| `@alloc/quick-lru` | 5.2.0 | MIT |  |
| `@asamuzakjp/css-color` | 3.2.0 | MIT |  |
| `@babel/code-frame` | 7.29.7 | MIT |  |
| `@babel/compat-data` | 7.29.7 | MIT |  |
| `@babel/core` | 7.29.7 | MIT |  |
| `@babel/generator` | 7.29.8 | MIT |  |
| `@babel/helper-compilation-targets` | 7.29.7 | MIT |  |
| `@babel/helper-globals` | 7.29.7 | MIT |  |
| `@babel/helper-module-imports` | 7.29.7 | MIT |  |
| `@babel/helper-module-transforms` | 7.29.7 | MIT |  |
| `@babel/helper-plugin-utils` | 7.27.1 | MIT |  |
| `@babel/helper-string-parser` | 7.29.7 | MIT |  |
| `@babel/helper-validator-identifier` | 7.29.7 | MIT |  |
| `@babel/helper-validator-option` | 7.29.7 | MIT |  |
| `@babel/helpers` | 7.29.10 | MIT |  |
| `@babel/parser` | 7.29.9 | MIT |  |
| `@babel/plugin-syntax-async-generators` | 7.8.4 | MIT |  |
| `@babel/plugin-syntax-bigint` | 7.8.3 | MIT |  |
| `@babel/plugin-syntax-class-properties` | 7.12.13 | MIT |  |
| `@babel/plugin-syntax-class-static-block` | 7.14.5 | MIT |  |
| `@babel/plugin-syntax-import-attributes` | 7.27.1 | MIT |  |
| `@babel/plugin-syntax-import-meta` | 7.10.4 | MIT |  |
| `@babel/plugin-syntax-json-strings` | 7.8.3 | MIT |  |
| `@babel/plugin-syntax-jsx` | 7.27.1 | MIT |  |
| `@babel/plugin-syntax-logical-assignment-operators` | 7.10.4 | MIT |  |
| `@babel/plugin-syntax-nullish-coalescing-operator` | 7.8.3 | MIT |  |
| `@babel/plugin-syntax-numeric-separator` | 7.10.4 | MIT |  |
| `@babel/plugin-syntax-object-rest-spread` | 7.8.3 | MIT |  |
| `@babel/plugin-syntax-optional-catch-binding` | 7.8.3 | MIT |  |
| `@babel/plugin-syntax-optional-chaining` | 7.8.3 | MIT |  |
| `@babel/plugin-syntax-private-property-in-object` | 7.14.5 | MIT |  |
| `@babel/plugin-syntax-top-level-await` | 7.14.5 | MIT |  |
| `@babel/plugin-syntax-typescript` | 7.27.1 | MIT |  |
| `@babel/runtime` | 7.28.4 | MIT |  |
| `@babel/runtime-corejs3` | 7.29.10 | MIT |  |
| `@babel/template` | 7.29.7 | MIT |  |
| `@babel/traverse` | 7.29.10 | MIT |  |
| `@babel/types` | 7.29.8 | MIT |  |
| `@bcoe/v8-coverage` | 0.2.3 | MIT |  |
| `@cacheable/memory` | 2.2.0 | MIT |  |
| `@cacheable/utils` | 2.5.0 | MIT |  |
| `@csstools/css-calc` | 2.1.4 | MIT |  |
| `@csstools/css-color-parser` | 3.1.0 | MIT |  |
| `@csstools/css-parser-algorithms` | 3.0.5 | MIT |  |
| `@csstools/css-tokenizer` | 3.0.4 | MIT |  |
| `@emnapi/core` | 1.10.0 | MIT | 当前平台未安装 |
| `@emnapi/runtime` | 1.10.0 | MIT | 当前平台未安装 |
| `@emnapi/wasi-threads` | 1.2.1 | MIT | 当前平台未安装 |
| `@epic-web/invariant` | 1.0.0 | MIT |  |
| `@esbuild/aix-ppc64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/android-arm` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/android-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/android-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/darwin-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/darwin-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/freebsd-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/freebsd-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-arm` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-ia32` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-loong64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-mips64el` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-ppc64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-riscv64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-s390x` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/linux-x64` | 0.25.12 | MIT |  |
| `@esbuild/netbsd-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/netbsd-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/openbsd-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/openbsd-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/openharmony-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/sunos-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/win32-arm64` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/win32-ia32` | 0.25.12 | MIT | 当前平台未安装 |
| `@esbuild/win32-x64` | 0.25.12 | MIT | 当前平台未安装 |
| `@eslint-community/eslint-utils` | 4.9.1 | MIT |  |
| `@eslint-community/regexpp` | 4.12.2 | MIT |  |
| `@img/colour` | 1.1.0 | MIT |  |
| `@img/sharp-wasm32/node_modules/@emnapi/runtime` | 1.11.3 | MIT | 当前平台未安装 |
| `@ioredis/commands` | 1.4.0 | MIT |  |
| `@isaacs/cliui/node_modules/ansi-regex` | 6.4.0 | MIT |  |
| `@isaacs/cliui/node_modules/strip-ansi` | 7.2.0 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/argparse` | 1.0.10 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/find-up` | 4.1.0 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/js-yaml` | 3.15.2 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/locate-path` | 5.0.0 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/p-limit` | 2.3.0 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/p-locate` | 4.1.0 | MIT |  |
| `@istanbuljs/load-nyc-config/node_modules/resolve-from` | 5.0.0 | MIT |  |
| `@istanbuljs/schema` | 0.1.3 | MIT |  |
| `@jest/console` | 30.5.2 | MIT |  |
| `@jest/core` | 30.5.2 | MIT |  |
| `@jest/diff-sequences` | 30.5.0 | MIT |  |
| `@jest/environment` | 30.5.2 | MIT |  |
| `@jest/environment-jsdom-abstract` | 30.5.2 | MIT |  |
| `@jest/expect` | 30.5.2 | MIT |  |
| `@jest/expect-utils` | 30.5.2 | MIT |  |
| `@jest/fake-timers` | 30.5.2 | MIT |  |
| `@jest/get-type` | 30.5.0 | MIT |  |
| `@jest/globals` | 30.5.2 | MIT |  |
| `@jest/pattern` | 30.5.0 | MIT |  |
| `@jest/react-is-18` | 18.3.1 | MIT |  |
| `@jest/react-is-19` | 19.3.1 | MIT |  |
| `@jest/reporters` | 30.5.2 | MIT |  |
| `@jest/schemas` | 30.5.0 | MIT |  |
| `@jest/snapshot-utils` | 30.5.1 | MIT |  |
| `@jest/source-map` | 30.5.2 | MIT |  |
| `@jest/test-result` | 30.5.2 | MIT |  |
| `@jest/test-sequencer` | 30.5.2 | MIT |  |
| `@jest/transform` | 30.5.2 | MIT |  |
| `@jest/types` | 30.5.1 | MIT |  |
| `@jridgewell/gen-mapping` | 0.3.13 | MIT |  |
| `@jridgewell/remapping` | 2.3.5 | MIT |  |
| `@jridgewell/resolve-uri` | 3.1.2 | MIT |  |
| `@jridgewell/sourcemap-codec` | 1.5.5 | MIT |  |
| `@jridgewell/trace-mapping` | 0.3.31 | MIT |  |
| `@keyv/bigmap` | 1.3.1 | MIT |  |
| `@keyv/serialize` | 1.1.1 | MIT |  |
| `@napi-rs/wasm-runtime` | 1.2.5 | MIT | 当前平台未安装 |
| `@next/env` | 16.4.2 | MIT |  |
| `@next/eslint-plugin-next` | 16.4.2 | MIT |  |
| `@next/eslint-plugin-next/node_modules/fast-glob` | 3.3.1 | MIT |  |
| `@next/swc-darwin-arm64` | 16.4.2 | MIT | 当前平台未安装 |
| `@next/swc-darwin-x64` | 16.4.2 | MIT | 当前平台未安装 |
| `@next/swc-linux-arm64-gnu` | 16.4.2 | MIT | 当前平台未安装 |
| `@next/swc-linux-arm64-musl` | 16.4.2 | MIT | 当前平台未安装 |
| `@next/swc-linux-x64-gnu` | 16.4.2 | MIT |  |
| `@next/swc-linux-x64-musl` | 16.4.2 | MIT | 当前平台未安装 |
| `@next/swc-win32-arm64-msvc` | 16.4.2 | MIT | 当前平台未安装 |
| `@next/swc-win32-x64-msvc` | 16.4.2 | MIT | 当前平台未安装 |
| `@nodelib/fs.scandir` | 2.1.5 | MIT |  |
| `@nodelib/fs.stat` | 2.0.5 | MIT |  |
| `@nodelib/fs.walk` | 1.2.8 | MIT |  |
| `@nolyfill/is-core-module` | 1.0.39 | MIT |  |
| `@parcel/watcher` | 2.6.0 | MIT |  |
| `@parcel/watcher-android-arm64` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-darwin-arm64` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-darwin-x64` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-freebsd-x64` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-linux-arm-glibc` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-linux-arm-musl` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-linux-arm64-glibc` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-linux-arm64-musl` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-linux-x64-glibc` | 2.6.0 | MIT |  |
| `@parcel/watcher-linux-x64-musl` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-win32-arm64` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher-win32-x64` | 2.6.0 | MIT | 当前平台未安装 |
| `@parcel/watcher/node_modules/node-addon-api` | 7.1.1 | MIT |  |
| `@parcel/watcher/node_modules/picomatch` | 4.0.7 | MIT |  |
| `@pinojs/redact` | 0.4.0 | MIT |  |
| `@pkgjs/parseargs` | 0.11.0 | MIT |  |
| `@pkgr/core` | 0.2.9 | MIT |  |
| `@prisma/streams-local/node_modules/ajv` | 8.20.0 | MIT |  |
| `@prisma/streams-local/node_modules/json-schema-traverse` | 1.0.0 | MIT |  |
| `@radix-ui/primitive` | 1.1.3 | MIT |  |
| `@radix-ui/react-compose-refs` | 1.1.2 | MIT |  |
| `@radix-ui/react-primitive` | 2.1.3 | MIT |  |
| `@radix-ui/react-slot` | 1.2.3 | MIT |  |
| `@radix-ui/react-toggle` | 1.1.10 | MIT |  |
| `@radix-ui/react-use-controllable-state` | 1.2.2 | MIT |  |
| `@radix-ui/react-use-effect-event` | 0.0.2 | MIT |  |
| `@radix-ui/react-use-layout-effect` | 1.1.1 | MIT |  |
| `@reactflow/background` | 11.3.14 | MIT |  |
| `@reactflow/controls` | 11.2.14 | MIT |  |
| `@reactflow/core` | 11.11.4 | MIT |  |
| `@reactflow/minimap` | 11.7.14 | MIT |  |
| `@reactflow/node-resizer` | 2.2.14 | MIT |  |
| `@reactflow/node-toolbar` | 1.3.14 | MIT |  |
| `@rtsao/scc` | 1.1.0 | MIT |  |
| `@sinclair/typebox` | 0.34.41 | MIT |  |
| `@standard-schema/spec` | 1.1.0 | MIT |  |
| `@swagger-api/apidom-parser-adapter-yaml-1-2/node_modules/@tree-sitter-grammars/tree-sitter-yaml` | 0.7.1 | MIT |  |
| `@swagger-api/apidom-parser-adapter-yaml-1-2/node_modules/tree-sitter` | 0.22.4 | MIT |  |
| `@tanstack/react-virtual` | 3.14.10 | MIT |  |
| `@tanstack/virtual-core` | 3.17.8 | MIT |  |
| `@testing-library/dom` | 10.4.2 | MIT |  |
| `@testing-library/dom/node_modules/ansi-styles` | 5.2.0 | MIT |  |
| `@testing-library/dom/node_modules/pretty-format` | 27.5.1 | MIT |  |
| `@testing-library/react` | 16.3.3 | MIT |  |
| `@tybys/wasm-util` | 0.10.4 | MIT | 当前平台未安装 |
| `@types/aria-query` | 5.0.4 | MIT |  |
| `@types/babel__core` | 7.20.5 | MIT |  |
| `@types/babel__generator` | 7.27.0 | MIT |  |
| `@types/babel__template` | 7.4.4 | MIT |  |
| `@types/babel__traverse` | 7.28.0 | MIT |  |
| `@types/crypto-js` | 4.2.2 | MIT |  |
| `@types/d3` | 7.4.3 | MIT |  |
| `@types/d3-array` | 3.2.2 | MIT |  |
| `@types/d3-axis` | 3.0.6 | MIT |  |
| `@types/d3-brush` | 3.0.6 | MIT |  |
| `@types/d3-chord` | 3.0.6 | MIT |  |
| `@types/d3-color` | 3.1.3 | MIT |  |
| `@types/d3-contour` | 3.0.6 | MIT |  |
| `@types/d3-delaunay` | 6.0.4 | MIT |  |
| `@types/d3-dispatch` | 3.0.7 | MIT |  |
| `@types/d3-drag` | 3.0.7 | MIT |  |
| `@types/d3-dsv` | 3.0.7 | MIT |  |
| `@types/d3-ease` | 3.0.2 | MIT |  |
| `@types/d3-fetch` | 3.0.7 | MIT |  |
| `@types/d3-force` | 3.0.10 | MIT |  |
| `@types/d3-format` | 3.0.4 | MIT |  |
| `@types/d3-geo` | 3.1.1 | MIT |  |
| `@types/d3-hierarchy` | 3.1.7 | MIT |  |
| `@types/d3-interpolate` | 3.0.4 | MIT |  |
| `@types/d3-path` | 3.1.1 | MIT |  |
| `@types/d3-polygon` | 3.0.2 | MIT |  |
| `@types/d3-quadtree` | 3.0.6 | MIT |  |
| `@types/d3-random` | 3.0.4 | MIT |  |
| `@types/d3-scale` | 4.0.9 | MIT |  |
| `@types/d3-scale-chromatic` | 3.1.0 | MIT |  |
| `@types/d3-selection` | 3.0.11 | MIT |  |
| `@types/d3-shape` | 3.2.0 | MIT |  |
| `@types/d3-time` | 3.0.4 | MIT |  |
| `@types/d3-time-format` | 4.0.3 | MIT |  |
| `@types/d3-timer` | 3.0.2 | MIT |  |
| `@types/d3-transition` | 3.0.9 | MIT |  |
| `@types/d3-zoom` | 3.0.8 | MIT |  |
| `@types/esrecurse` | 4.3.1 | MIT |  |
| `@types/estree` | 1.0.9 | MIT |  |
| `@types/geojson` | 7946.0.16 | MIT |  |
| `@types/hast` | 3.0.4 | MIT |  |
| `@types/ioredis` | 4.28.10 | MIT |  |
| `@types/istanbul-lib-coverage` | 2.0.6 | MIT |  |
| `@types/istanbul-lib-report` | 3.0.3 | MIT |  |
| `@types/istanbul-reports` | 3.0.4 | MIT |  |
| `@types/jest` | 30.0.0 | MIT |  |
| `@types/jsdom` | 21.1.7 | MIT |  |
| `@types/json-schema` | 7.0.15 | MIT |  |
| `@types/json5` | 0.0.29 | MIT |  |
| `@types/lodash` | 4.17.26 | MIT |  |
| `@types/node` | 22.19.1 | MIT |  |
| `@types/node-cron` | 3.0.11 | MIT |  |
| `@types/pegjs` | 0.10.6 | MIT |  |
| `@types/prismjs` | 1.26.5 | MIT |  |
| `@types/ramda` | 0.30.2 | MIT |  |
| `@types/react` | 19.3.0 | MIT |  |
| `@types/react-dom` | 19.3.0 | MIT |  |
| `@types/stack-utils` | 2.0.3 | MIT |  |
| `@types/swagger-ui-react` | 5.18.0 | MIT |  |
| `@types/tough-cookie` | 4.0.5 | MIT |  |
| `@types/trusted-types` | 2.0.7 | MIT |  |
| `@types/unist` | 3.0.3 | MIT |  |
| `@types/use-sync-external-store` | 0.0.6 | MIT |  |
| `@types/yargs` | 17.0.35 | MIT |  |
| `@types/yargs-parser` | 21.0.3 | MIT |  |
| `@typescript-eslint/eslint-plugin` | 8.72.0 | MIT |  |
| `@typescript-eslint/eslint-plugin/node_modules/ignore` | 7.0.13 | MIT |  |
| `@typescript-eslint/parser` | 8.72.0 | MIT |  |
| `@typescript-eslint/project-service` | 8.72.0 | MIT |  |
| `@typescript-eslint/scope-manager` | 8.72.0 | MIT |  |
| `@typescript-eslint/tsconfig-utils` | 8.72.0 | MIT |  |
| `@typescript-eslint/type-utils` | 8.72.0 | MIT |  |
| `@typescript-eslint/types` | 8.72.0 | MIT |  |
| `@typescript-eslint/typescript-estree` | 8.72.0 | MIT |  |
| `@typescript-eslint/utils` | 8.72.0 | MIT |  |
| `@typescript-eslint/visitor-keys` | 8.72.0 | MIT |  |
| `@unrs/resolver-binding-android-arm-eabi` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-android-arm64` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-darwin-arm64` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-darwin-x64` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-freebsd-x64` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-arm-gnueabihf` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-arm-musleabihf` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-arm64-gnu` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-arm64-musl` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-loong64-gnu` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-loong64-musl` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-ppc64-gnu` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-riscv64-gnu` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-riscv64-musl` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-s390x-gnu` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-linux-x64-gnu` | 1.12.2 | MIT |  |
| `@unrs/resolver-binding-linux-x64-musl` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-openharmony-arm64` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-wasm32-wasi` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-win32-arm64-msvc` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-win32-ia32-msvc` | 1.12.2 | MIT | 当前平台未安装 |
| `@unrs/resolver-binding-win32-x64-msvc` | 1.12.2 | MIT | 当前平台未安装 |
| `@upstash/core-analytics` | 0.0.10 | MIT |  |
| `@upstash/ratelimit` | 2.0.7 | MIT |  |
| `@upstash/redis` | 1.35.6 | MIT |  |
| `@visx/curve` | 4.0.1-alpha.0 | MIT |  |
| `@visx/event` | 4.0.1-alpha.0 | MIT |  |
| `@visx/grid` | 4.0.1-alpha.0 | MIT |  |
| `@visx/group` | 4.0.1-alpha.0 | MIT |  |
| `@visx/point` | 4.0.1-alpha.0 | MIT |  |
| `@visx/responsive` | 4.0.1-alpha.0 | MIT |  |
| `@visx/scale` | 4.0.1-alpha.0 | MIT |  |
| `@visx/shape` | 4.0.1-alpha.0 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-array` | 3.0.3 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-color` | 3.1.0 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-delaunay` | 6.0.1 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-format` | 3.0.1 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-geo` | 3.1.0 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-interpolate` | 3.0.1 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-scale` | 4.0.2 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-shape` | 3.1.7 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-time` | 3.0.0 | MIT |  |
| `@visx/vendor/node_modules/@types/d3-time-format` | 2.1.0 | MIT |  |
| `@xyflow/react` | 12.9.3 | MIT |  |
| `@xyflow/system` | 0.0.73 | MIT |  |
| `acorn` | 8.19.0 | MIT |  |
| `acorn-jsx` | 5.3.2 | MIT |  |
| `agent-base` | 6.0.2 | MIT |  |
| `ajv` | 6.15.0 | MIT |  |
| `ansi-escapes` | 4.3.2 | MIT |  |
| `ansi-regex` | 5.0.1 | MIT |  |
| `ansi-styles` | 4.3.0 | MIT |  |
| `any-promise` | 1.3.0 | MIT |  |
| `arg` | 5.0.2 | MIT |  |
| `array-buffer-byte-length` | 1.0.2 | MIT |  |
| `array-includes` | 3.1.9 | MIT |  |
| `array.prototype.findlast` | 1.2.5 | MIT |  |
| `array.prototype.findlastindex` | 1.2.6 | MIT |  |
| `array.prototype.flat` | 1.3.3 | MIT |  |
| `array.prototype.flatmap` | 1.3.3 | MIT |  |
| `array.prototype.tosorted` | 1.1.4 | MIT |  |
| `arraybuffer.prototype.slice` | 1.0.4 | MIT |  |
| `ast-types-flow` | 0.0.8 | MIT |  |
| `async-function` | 1.0.0 | MIT |  |
| `asynckit` | 0.4.0 | MIT |  |
| `atomic-sleep` | 1.0.0 | MIT |  |
| `autolinker` | 3.16.2 | MIT |  |
| `autoprefixer` | 10.4.22 | MIT |  |
| `available-typed-arrays` | 1.0.7 | MIT |  |
| `aws-ssl-profiles` | 1.1.2 | MIT |  |
| `axios` | 1.20.0 | MIT |  |
| `babel-jest` | 30.5.2 | MIT |  |
| `babel-plugin-jest-hoist` | 30.5.0 | MIT |  |
| `babel-preset-current-node-syntax` | 1.2.0 | MIT |  |
| `babel-preset-jest` | 30.5.0 | MIT |  |
| `balanced-match` | 4.0.4 | MIT |  |
| `base64-js` | 1.5.1 | MIT |  |
| `better-result` | 2.10.0 | MIT |  |
| `binary-extensions` | 2.3.0 | MIT |  |
| `brace-expansion` | 5.0.12 | MIT |  |
| `braces` | 3.0.3 | MIT |  |
| `browserslist` | 4.29.4 | MIT |  |
| `bs-logger` | 0.2.6 | MIT |  |
| `buffer` | 6.0.3 | MIT |  |
| `c12` | 3.3.4 | MIT |  |
| `cacheable` | 2.5.0 | MIT |  |
| `call-bind` | 1.0.9 | MIT |  |
| `call-bind-apply-helpers` | 1.0.2 | MIT |  |
| `call-bound` | 1.0.4 | MIT |  |
| `callsites` | 3.1.0 | MIT |  |
| `camelcase` | 5.3.1 | MIT |  |
| `camelcase-css` | 2.0.1 | MIT |  |
| `chalk` | 4.1.2 | MIT |  |
| `char-regex` | 1.0.2 | MIT |  |
| `character-entities` | 2.0.2 | MIT |  |
| `character-entities-legacy` | 3.0.0 | MIT |  |
| `character-reference-invalid` | 2.0.1 | MIT |  |
| `chokidar` | 5.0.0 | MIT |  |
| `ci-info` | 4.3.1 | MIT |  |
| `cjs-module-lexer` | 2.3.0 | MIT |  |
| `classcat` | 5.0.5 | MIT |  |
| `classnames` | 2.5.1 | MIT |  |
| `client-only` | 0.0.1 | MIT |  |
| `cliui/node_modules/emoji-regex` | 8.0.0 | MIT |  |
| `cliui/node_modules/string-width` | 4.2.3 | MIT |  |
| `cliui/node_modules/wrap-ansi` | 7.0.0 | MIT |  |
| `co` | 4.6.0 | MIT |  |
| `collect-v8-coverage` | 1.0.3 | MIT |  |
| `color-convert` | 2.0.1 | MIT |  |
| `color-name` | 1.1.4 | MIT |  |
| `colorette` | 2.0.20 | MIT |  |
| `combined-stream` | 1.0.8 | MIT |  |
| `comma-separated-tokens` | 2.0.3 | MIT |  |
| `commander` | 4.1.1 | MIT |  |
| `concat-map` | 0.0.1 | MIT |  |
| `confbox` | 0.2.4 | MIT |  |
| `convert-source-map` | 2.0.0 | MIT |  |
| `cookie` | 1.0.2 | MIT |  |
| `copy-to-clipboard` | 3.3.3 | MIT |  |
| `core-js-pure` | 3.51.0 | MIT |  |
| `cross-env` | 10.1.0 | MIT |  |
| `cross-spawn` | 7.0.6 | MIT |  |
| `crypto-js` | 4.2.0 | MIT |  |
| `css.escape` | 1.5.1 | MIT |  |
| `cssesc` | 3.0.0 | MIT |  |
| `cssstyle` | 4.6.0 | MIT |  |
| `csstype` | 3.2.3 | MIT |  |
| `daisyui` | 5.5.5 | MIT |  |
| `data-urls` | 5.0.0 | MIT |  |
| `data-view-buffer` | 1.0.2 | MIT |  |
| `data-view-byte-length` | 1.0.2 | MIT |  |
| `data-view-byte-offset` | 1.0.1 | MIT |  |
| `date-fns` | 4.1.0 | MIT |  |
| `dateformat` | 4.6.3 | MIT |  |
| `debug` | 4.4.3 | MIT |  |
| `decimal.js` | 10.6.0 | MIT |  |
| `decode-named-character-reference` | 1.2.0 | MIT |  |
| `dedent` | 1.7.2 | MIT |  |
| `deep-extend` | 0.6.0 | MIT |  |
| `deep-is` | 0.1.4 | MIT |  |
| `deepmerge` | 4.3.1 | MIT |  |
| `define-data-property` | 1.1.4 | MIT |  |
| `define-properties` | 1.2.1 | MIT |  |
| `defu` | 6.1.7 | MIT |  |
| `delayed-stream` | 1.0.0 | MIT |  |
| `dequal` | 2.0.3 | MIT |  |
| `destr` | 2.0.5 | MIT |  |
| `detect-newline` | 3.1.0 | MIT |  |
| `dlv` | 1.1.3 | MIT |  |
| `dom-accessibility-api` | 0.5.16 | MIT |  |
| `drange` | 1.1.1 | MIT |  |
| `dunder-proto` | 1.0.1 | MIT |  |
| `eastasianwidth` | 0.2.0 | MIT |  |
| `effect` | 3.20.0 | MIT |  |
| `emittery` | 0.13.1 | MIT |  |
| `emoji-regex` | 9.2.2 | MIT |  |
| `empathic` | 2.0.0 | MIT |  |
| `end-of-stream` | 1.4.5 | MIT |  |
| `env-paths` | 3.0.0 | MIT |  |
| `error-ex` | 1.3.4 | MIT |  |
| `es-abstract` | 1.24.2 | MIT |  |
| `es-define-property` | 1.0.1 | MIT |  |
| `es-errors` | 1.3.0 | MIT |  |
| `es-iterator-helpers` | 1.4.0 | MIT |  |
| `es-module-lexer` | 2.3.2 | MIT |  |
| `es-object-atoms` | 1.1.2 | MIT |  |
| `es-set-tostringtag` | 2.1.0 | MIT |  |
| `es-shim-unscopables` | 1.1.0 | MIT |  |
| `es-to-primitive` | 1.3.0 | MIT |  |
| `esbuild` | 0.25.12 | MIT |  |
| `escalade` | 3.2.0 | MIT |  |
| `escape-string-regexp` | 4.0.0 | MIT |  |
| `eslint` | 10.13.0 | MIT |  |
| `eslint-config-next` | 16.4.2 | MIT |  |
| `eslint-config-next/node_modules/balanced-match` | 1.0.2 | MIT |  |
| `eslint-config-next/node_modules/brace-expansion` | 1.1.21 | MIT |  |
| `eslint-config-next/node_modules/eslint-plugin-import` | 2.32.0 | MIT |  |
| `eslint-config-next/node_modules/eslint-plugin-import/node_modules/debug` | 3.2.7 | MIT |  |
| `eslint-config-next/node_modules/eslint-plugin-jsx-a11y` | 6.10.2 | MIT |  |
| `eslint-config-next/node_modules/eslint-plugin-react` | 7.37.5 | MIT |  |
| `eslint-config-next/node_modules/globals` | 16.4.0 | MIT |  |
| `eslint-config-next/node_modules/resolve` | 2.0.0-next.7 | MIT |  |
| `eslint-import-resolver-node` | 0.3.9 | MIT |  |
| `eslint-import-resolver-node/node_modules/debug` | 3.2.7 | MIT |  |
| `eslint-module-utils` | 2.14.0 | MIT |  |
| `eslint-module-utils/node_modules/debug` | 3.2.7 | MIT |  |
| `eslint-plugin-react-hooks` | 7.1.1 | MIT |  |
| `execa` | 5.1.1 | MIT |  |
| `exit-x` | 0.2.2 | MIT |  |
| `expect` | 30.5.2 | MIT |  |
| `exsolve` | 1.1.3 | MIT |  |
| `fast-check` | 3.23.2 | MIT |  |
| `fast-copy` | 3.1.0 | MIT |  |
| `fast-decode-uri-component` | 1.0.1 | MIT |  |
| `fast-deep-equal` | 3.1.3 | MIT |  |
| `fast-glob` | 3.3.3 | MIT |  |
| `fast-json-patch` | 3.1.1 | MIT |  |
| `fast-json-stable-stringify` | 2.1.0 | MIT |  |
| `fast-levenshtein` | 2.0.6 | MIT |  |
| `fast-querystring` | 1.1.2 | MIT |  |
| `fast-safe-stringify` | 2.1.1 | MIT |  |
| `fault` | 1.0.4 | MIT |  |
| `file-entry-cache` | 11.1.5 | MIT |  |
| `fill-range` | 7.1.1 | MIT |  |
| `find-my-way` | 9.7.0 | MIT |  |
| `find-up` | 5.0.0 | MIT |  |
| `flat-cache` | 6.1.23 | MIT |  |
| `follow-redirects` | 1.16.1 | MIT |  |
| `for-each` | 0.3.5 | MIT |  |
| `form-data` | 4.0.6 | MIT |  |
| `format` | 0.2.2 | MIT |  |
| `formdata-node` | 6.0.3 | MIT |  |
| `fraction.js` | 5.3.4 | MIT |  |
| `fsevents` | 2.3.3 | MIT | 当前平台未安装 |
| `function-bind` | 1.1.2 | MIT |  |
| `function.prototype.name` | 1.1.8 | MIT |  |
| `functions-have-names` | 1.2.3 | MIT |  |
| `generate-function` | 2.3.1 | MIT |  |
| `generator-function` | 2.0.1 | MIT |  |
| `gensync` | 1.0.0-beta.2 | MIT |  |
| `get-intrinsic` | 1.3.0 | MIT |  |
| `get-package-type` | 0.1.0 | MIT |  |
| `get-port-please` | 3.2.0 | MIT |  |
| `get-proto` | 1.0.1 | MIT |  |
| `get-stream` | 6.0.1 | MIT |  |
| `get-symbol-description` | 1.1.0 | MIT |  |
| `get-tsconfig` | 4.13.0 | MIT |  |
| `giget` | 3.3.1 | MIT |  |
| `globalthis` | 1.0.4 | MIT |  |
| `gopd` | 1.2.0 | MIT |  |
| `grammex` | 3.1.13 | MIT |  |
| `graphmatch` | 1.1.1 | MIT |  |
| `handlebars` | 4.7.10 | MIT |  |
| `has-bigints` | 1.1.0 | MIT |  |
| `has-flag` | 4.0.0 | MIT |  |
| `has-property-descriptors` | 1.0.2 | MIT |  |
| `has-proto` | 1.2.0 | MIT |  |
| `has-symbols` | 1.1.0 | MIT |  |
| `has-tostringtag` | 1.0.2 | MIT |  |
| `hashery` | 1.5.1 | MIT |  |
| `hasown` | 2.0.4 | MIT |  |
| `hast-util-parse-selector` | 4.0.0 | MIT |  |
| `hastscript` | 9.0.1 | MIT |  |
| `help-me` | 5.0.0 | MIT |  |
| `hermes-estree` | 0.25.1 | MIT |  |
| `hermes-parser` | 0.25.1 | MIT |  |
| `hookified` | 1.15.1 | MIT |  |
| `html-encoding-sniffer` | 4.0.0 | MIT |  |
| `html-escaper` | 2.0.2 | MIT |  |
| `http-proxy-agent` | 7.0.2 | MIT |  |
| `http-proxy-agent/node_modules/agent-base` | 7.1.4 | MIT |  |
| `https-proxy-agent` | 5.0.1 | MIT |  |
| `iconv-lite` | 0.7.3 | MIT |  |
| `ignore` | 5.3.2 | MIT |  |
| `immutable` | 5.1.9 | MIT |  |
| `import-local` | 3.2.0 | MIT |  |
| `imurmurhash` | 0.1.4 | MIT |  |
| `internal-slot` | 1.1.0 | MIT |  |
| `invariant` | 2.2.4 | MIT |  |
| `ioredis` | 5.8.2 | MIT |  |
| `is-alphabetical` | 2.0.1 | MIT |  |
| `is-alphanumerical` | 2.0.1 | MIT |  |
| `is-array-buffer` | 3.0.5 | MIT |  |
| `is-arrayish` | 0.2.1 | MIT |  |
| `is-async-function` | 2.1.1 | MIT |  |
| `is-bigint` | 1.1.0 | MIT |  |
| `is-binary-path` | 2.1.0 | MIT |  |
| `is-boolean-object` | 1.2.2 | MIT |  |
| `is-bun-module` | 2.0.0 | MIT |  |
| `is-callable` | 1.2.7 | MIT |  |
| `is-core-module` | 2.17.0 | MIT |  |
| `is-data-view` | 1.0.2 | MIT |  |
| `is-date-object` | 1.1.0 | MIT |  |
| `is-decimal` | 2.0.1 | MIT |  |
| `is-extglob` | 2.1.1 | MIT |  |
| `is-finalizationregistry` | 1.1.1 | MIT |  |
| `is-fullwidth-code-point` | 3.0.0 | MIT |  |
| `is-generator-fn` | 2.1.0 | MIT |  |
| `is-generator-function` | 1.1.2 | MIT |  |
| `is-glob` | 4.0.3 | MIT |  |
| `is-hexadecimal` | 2.0.1 | MIT |  |
| `is-map` | 2.0.3 | MIT |  |
| `is-negative-zero` | 2.0.3 | MIT |  |
| `is-number` | 7.0.0 | MIT |  |
| `is-number-object` | 1.1.1 | MIT |  |
| `is-potential-custom-element-name` | 1.0.1 | MIT |  |
| `is-property` | 1.0.2 | MIT |  |
| `is-regex` | 1.2.1 | MIT |  |
| `is-set` | 2.0.3 | MIT |  |
| `is-shared-array-buffer` | 1.0.4 | MIT |  |
| `is-stream` | 2.0.1 | MIT |  |
| `is-string` | 1.1.1 | MIT |  |
| `is-symbol` | 1.1.1 | MIT |  |
| `is-typed-array` | 1.1.15 | MIT |  |
| `is-weakmap` | 2.0.2 | MIT |  |
| `is-weakref` | 1.1.1 | MIT |  |
| `is-weakset` | 2.0.4 | MIT |  |
| `isarray` | 2.0.5 | MIT |  |
| `iterator.prototype` | 1.1.5 | MIT |  |
| `jest` | 30.5.2 | MIT |  |
| `jest-changed-files` | 30.5.1 | MIT |  |
| `jest-circus` | 30.5.2 | MIT |  |
| `jest-circus/node_modules/pure-rand` | 7.0.1 | MIT |  |
| `jest-cli` | 30.5.2 | MIT |  |
| `jest-config` | 30.5.2 | MIT |  |
| `jest-diff` | 30.5.2 | MIT |  |
| `jest-docblock` | 30.5.0 | MIT |  |
| `jest-each` | 30.5.2 | MIT |  |
| `jest-environment-jsdom` | 30.5.2 | MIT |  |
| `jest-environment-node` | 30.5.2 | MIT |  |
| `jest-haste-map` | 30.5.1 | MIT |  |
| `jest-haste-map/node_modules/fdir` | 6.5.0 | MIT |  |
| `jest-haste-map/node_modules/picomatch` | 4.0.7 | MIT |  |
| `jest-leak-detector` | 30.5.1 | MIT |  |
| `jest-matcher-utils` | 30.5.2 | MIT |  |
| `jest-message-util` | 30.5.1 | MIT |  |
| `jest-message-util/node_modules/picomatch` | 4.0.7 | MIT |  |
| `jest-mock` | 30.5.2 | MIT |  |
| `jest-regex-util` | 30.5.0 | MIT |  |
| `jest-resolve` | 30.5.1 | MIT |  |
| `jest-resolve-dependencies` | 30.5.2 | MIT |  |
| `jest-runner` | 30.5.2 | MIT |  |
| `jest-runtime` | 30.5.2 | MIT |  |
| `jest-snapshot` | 30.5.2 | MIT |  |
| `jest-util` | 30.5.1 | MIT |  |
| `jest-util/node_modules/picomatch` | 4.0.7 | MIT |  |
| `jest-validate` | 30.5.1 | MIT |  |
| `jest-validate/node_modules/camelcase` | 6.3.0 | MIT |  |
| `jest-watcher` | 30.5.2 | MIT |  |
| `jest-worker` | 30.5.1 | MIT |  |
| `jest-worker/node_modules/supports-color` | 8.1.1 | MIT |  |
| `jiti` | 2.6.1 | MIT |  |
| `jose` | 6.2.12 | MIT |  |
| `joycon` | 3.1.1 | MIT |  |
| `js-file-download` | 0.4.12 | MIT |  |
| `js-tokens` | 4.0.0 | MIT |  |
| `js-yaml` | 4.3.2 | MIT |  |
| `jsdom` | 26.1.0 | MIT |  |
| `jsdom/node_modules/agent-base` | 7.1.4 | MIT |  |
| `jsdom/node_modules/https-proxy-agent` | 7.0.6 | MIT |  |
| `jsesc` | 3.1.0 | MIT |  |
| `json-parse-even-better-errors` | 2.3.1 | MIT |  |
| `json-schema-traverse` | 0.4.1 | MIT |  |
| `json-stable-stringify-without-jsonify` | 1.0.1 | MIT |  |
| `json5` | 2.2.3 | MIT |  |
| `jsx-ast-utils` | 3.3.5 | MIT |  |
| `keyv` | 5.6.0 | MIT |  |
| `language-tags` | 1.0.9 | MIT |  |
| `leven` | 3.1.0 | MIT |  |
| `levn` | 0.4.1 | MIT |  |
| `lilconfig` | 3.1.3 | MIT |  |
| `lines-and-columns` | 1.2.4 | MIT |  |
| `locate-path` | 6.0.0 | MIT |  |
| `lodash` | 4.18.1 | MIT |  |
| `lodash.debounce` | 4.0.8 | MIT |  |
| `lodash.defaults` | 4.2.0 | MIT |  |
| `lodash.isarguments` | 3.1.0 | MIT |  |
| `lodash.memoize` | 4.1.2 | MIT |  |
| `loose-envify` | 1.4.0 | MIT |  |
| `lowlight` | 1.20.0 | MIT |  |
| `lru.min` | 1.1.5 | MIT |  |
| `lz-string` | 1.5.0 | MIT |  |
| `make-dir` | 4.0.0 | MIT |  |
| `math-intrinsics` | 1.1.0 | MIT |  |
| `merge-stream` | 2.0.0 | MIT |  |
| `merge2` | 1.4.1 | MIT |  |
| `micromatch` | 4.0.8 | MIT |  |
| `mime-db` | 1.52.0 | MIT |  |
| `mime-types` | 2.1.35 | MIT |  |
| `mimic-fn` | 2.1.0 | MIT |  |
| `minim` | 0.23.8 | MIT |  |
| `minimist` | 1.2.8 | MIT |  |
| `ms` | 2.1.3 | MIT |  |
| `mysql2` | 3.24.6 | MIT |  |
| `mz` | 2.7.0 | MIT |  |
| `named-placeholders` | 1.1.6 | MIT |  |
| `nanoid` | 3.3.20 | MIT |  |
| `napi-postinstall` | 0.3.4 | MIT |  |
| `natural-compare` | 1.4.0 | MIT |  |
| `neo-async` | 2.6.2 | MIT |  |
| `neotraverse` | 1.0.1 | MIT |  |
| `next` | 16.4.2 | MIT |  |
| `next/node_modules/postcss` | 8.5.23 | MIT |  |
| `node-abort-controller` | 3.1.1 | MIT |  |
| `node-addon-api` | 8.9.2 | MIT |  |
| `node-exports-info` | 1.6.2 | MIT |  |
| `node-gyp-build` | 4.8.4 | MIT |  |
| `node-int64` | 0.4.0 | MIT |  |
| `node-releases` | 2.0.59 | MIT |  |
| `normalize-path` | 3.0.0 | MIT |  |
| `normalize-range` | 0.1.2 | MIT |  |
| `npm-run-path` | 4.0.1 | MIT |  |
| `nwsapi` | 2.2.28 | MIT |  |
| `object-assign` | 4.1.1 | MIT |  |
| `object-hash` | 3.0.0 | MIT |  |
| `object-inspect` | 1.13.4 | MIT |  |
| `object-keys` | 1.1.1 | MIT |  |
| `object.assign` | 4.1.7 | MIT |  |
| `object.entries` | 1.1.9 | MIT |  |
| `object.fromentries` | 2.0.8 | MIT |  |
| `object.groupby` | 1.0.3 | MIT |  |
| `object.values` | 1.2.1 | MIT |  |
| `ohash` | 2.0.12 | MIT |  |
| `on-exit-leak-free` | 2.1.2 | MIT |  |
| `onetime` | 5.1.2 | MIT |  |
| `optionator` | 0.9.4 | MIT |  |
| `own-keys` | 1.0.1 | MIT |  |
| `p-limit` | 3.1.0 | MIT |  |
| `p-locate` | 5.0.0 | MIT |  |
| `p-try` | 2.2.0 | MIT |  |
| `parse-entities` | 4.0.2 | MIT |  |
| `parse-entities/node_modules/@types/unist` | 2.0.11 | MIT |  |
| `parse-json` | 5.2.0 | MIT |  |
| `parse5` | 7.3.0 | MIT |  |
| `path-exists` | 4.0.0 | MIT |  |
| `path-key` | 3.1.1 | MIT |  |
| `path-parse` | 1.0.7 | MIT |  |
| `pathe` | 2.0.3 | MIT |  |
| `perfect-debounce` | 2.1.0 | MIT |  |
| `picomatch` | 2.3.2 | MIT |  |
| `pify` | 2.3.0 | MIT |  |
| `pino` | 10.1.0 | MIT |  |
| `pino-abstract-transport` | 2.0.0 | MIT |  |
| `pino-pretty` | 13.1.2 | MIT |  |
| `pino-pretty/node_modules/strip-json-comments` | 5.0.3 | MIT |  |
| `pino-roll` | 4.0.0 | MIT |  |
| `pino-std-serializers` | 7.0.0 | MIT |  |
| `pirates` | 4.0.7 | MIT |  |
| `pkg-dir` | 4.2.0 | MIT |  |
| `pkg-dir/node_modules/find-up` | 4.1.0 | MIT |  |
| `pkg-dir/node_modules/locate-path` | 5.0.0 | MIT |  |
| `pkg-dir/node_modules/p-limit` | 2.3.0 | MIT |  |
| `pkg-dir/node_modules/p-locate` | 4.1.0 | MIT |  |
| `pkg-types` | 2.4.0 | MIT |  |
| `pkg-types/node_modules/confbox` | 0.3.1 | MIT |  |
| `possible-typed-array-names` | 1.1.0 | MIT |  |
| `postcss` | 8.5.31 | MIT |  |
| `postcss-import` | 15.1.0 | MIT |  |
| `postcss-js` | 4.1.0 | MIT |  |
| `postcss-load-config` | 6.0.1 | MIT |  |
| `postcss-nested` | 6.2.0 | MIT |  |
| `postcss-selector-parser` | 6.1.5 | MIT |  |
| `postcss-value-parser` | 4.2.0 | MIT |  |
| `prelude-ls` | 1.2.1 | MIT |  |
| `prettier` | 3.6.2 | MIT |  |
| `prettier-plugin-tailwindcss` | 0.7.1 | MIT |  |
| `pretty-format` | 30.5.1 | MIT |  |
| `pretty-format/node_modules/ansi-styles` | 5.2.0 | MIT |  |
| `prisma/node_modules/mysql2` | 3.24.4 | MIT |  |
| `prismjs` | 1.30.0 | MIT |  |
| `process-warning` | 5.0.0 | MIT |  |
| `prop-types` | 15.8.1 | MIT |  |
| `prop-types/node_modules/react-is` | 16.13.1 | MIT |  |
| `proper-lockfile` | 4.1.2 | MIT |  |
| `property-information` | 7.1.0 | MIT |  |
| `proxy-from-env` | 2.1.0 | MIT |  |
| `pump` | 3.0.3 | MIT |  |
| `punycode` | 2.3.1 | MIT |  |
| `pure-rand` | 6.1.0 | MIT |  |
| `qified` | 0.10.1 | MIT |  |
| `qified/node_modules/hookified` | 2.2.0 | MIT |  |
| `querystringify` | 2.2.0 | MIT |  |
| `queue-microtask` | 1.2.3 | MIT |  |
| `quick-format-unescaped` | 4.0.4 | MIT |  |
| `ramda` | 0.30.1 | MIT |  |
| `randexp` | 0.5.3 | MIT |  |
| `randombytes` | 2.1.0 | MIT |  |
| `rc9` | 3.1.0 | MIT |  |
| `react` | 19.3.1 | MIT |  |
| `react-copy-to-clipboard` | 5.1.1 | MIT |  |
| `react-dom` | 19.3.1 | MIT |  |
| `react-immutable-proptypes` | 2.2.0 | MIT |  |
| `react-immutable-pure-component` | 2.2.2 | MIT |  |
| `react-is` | 17.0.2 | MIT |  |
| `react-redux` | 9.3.0 | MIT |  |
| `react-syntax-highlighter` | 16.1.0 | MIT |  |
| `reactflow` | 11.11.4 | MIT |  |
| `read-cache` | 1.0.0 | MIT |  |
| `readdirp` | 5.1.1 | MIT |  |
| `real-require` | 0.2.0 | MIT |  |
| `redis-errors` | 1.2.0 | MIT |  |
| `redis-parser` | 3.0.0 | MIT |  |
| `redux` | 5.0.1 | MIT |  |
| `reflect.getprototypeof` | 1.0.10 | MIT |  |
| `refractor` | 5.0.0 | MIT |  |
| `regexp.prototype.flags` | 1.5.4 | MIT |  |
| `remarkable` | 2.0.1 | MIT |  |
| `remarkable/node_modules/argparse` | 1.0.10 | MIT |  |
| `remeda` | 2.33.4 | MIT |  |
| `repeat-string` | 1.6.1 | MIT |  |
| `require-directory` | 2.1.1 | MIT |  |
| `require-from-string` | 2.0.2 | MIT |  |
| `requires-port` | 1.0.0 | MIT |  |
| `reselect` | 5.1.1 | MIT |  |
| `resolve` | 1.22.11 | MIT |  |
| `resolve-cwd` | 3.0.0 | MIT |  |
| `resolve-cwd/node_modules/resolve-from` | 5.0.0 | MIT |  |
| `resolve-pkg-maps` | 1.0.0 | MIT |  |
| `ret` | 0.2.2 | MIT |  |
| `retry` | 0.12.0 | MIT |  |
| `reusify` | 1.1.0 | MIT |  |
| `rrweb-cssom` | 0.8.0 | MIT |  |
| `run-parallel` | 1.2.0 | MIT |  |
| `safe-array-concat` | 1.1.3 | MIT |  |
| `safe-buffer` | 5.2.1 | MIT |  |
| `safe-push-apply` | 1.0.0 | MIT |  |
| `safe-regex-test` | 1.1.0 | MIT |  |
| `safe-regex2` | 5.1.2 | MIT |  |
| `safe-regex2/node_modules/ret` | 0.5.1 | MIT |  |
| `safe-stable-stringify` | 2.5.0 | MIT |  |
| `safer-buffer` | 2.1.2 | MIT |  |
| `scheduler` | 0.28.0 | MIT |  |
| `serialize-error` | 8.1.0 | MIT |  |
| `set-function-length` | 1.2.2 | MIT |  |
| `set-function-name` | 2.0.2 | MIT |  |
| `set-proto` | 1.0.0 | MIT |  |
| `shebang-command` | 2.0.0 | MIT |  |
| `shebang-regex` | 3.0.0 | MIT |  |
| `side-channel` | 1.1.1 | MIT |  |
| `side-channel-list` | 1.0.1 | MIT |  |
| `side-channel-map` | 1.0.1 | MIT |  |
| `side-channel-weakmap` | 1.0.2 | MIT |  |
| `slash` | 3.0.0 | MIT |  |
| `sonic-boom` | 4.2.0 | MIT |  |
| `space-separated-tokens` | 2.0.2 | MIT |  |
| `sql-escaper` | 1.5.2 | MIT |  |
| `stable-hash` | 0.0.5 | MIT |  |
| `stack-utils` | 2.0.6 | MIT |  |
| `stack-utils/node_modules/escape-string-regexp` | 2.0.0 | MIT |  |
| `standard-as-callback` | 2.1.0 | MIT |  |
| `std-env` | 3.10.0 | MIT |  |
| `stop-iteration-iterator` | 1.1.0 | MIT |  |
| `string-length` | 4.0.2 | MIT |  |
| `string-width` | 5.1.2 | MIT |  |
| `string-width-cjs` | 4.2.3 | MIT |  |
| `string-width-cjs/node_modules/emoji-regex` | 8.0.0 | MIT |  |
| `string-width/node_modules/ansi-regex` | 6.4.0 | MIT |  |
| `string-width/node_modules/strip-ansi` | 7.2.0 | MIT |  |
| `string.prototype.includes` | 2.0.1 | MIT |  |
| `string.prototype.matchall` | 4.1.0 | MIT |  |
| `string.prototype.repeat` | 1.0.0 | MIT |  |
| `string.prototype.trim` | 1.2.10 | MIT |  |
| `string.prototype.trimend` | 1.0.9 | MIT |  |
| `string.prototype.trimstart` | 1.0.8 | MIT |  |
| `strip-ansi` | 6.0.1 | MIT |  |
| `strip-ansi-cjs` | 6.0.1 | MIT |  |
| `strip-bom` | 4.0.0 | MIT |  |
| `strip-final-newline` | 2.0.0 | MIT |  |
| `strip-json-comments` | 3.1.1 | MIT |  |
| `styled-jsx` | 5.1.6 | MIT |  |
| `sucrase` | 3.35.1 | MIT |  |
| `supports-color` | 7.2.0 | MIT |  |
| `supports-preserve-symlinks-flag` | 1.0.0 | MIT |  |
| `swagger-ui-react/node_modules/react-debounce-input` | 3.3.0 | MIT |  |
| `swagger-ui-react/node_modules/react-inspector` | 6.0.2 | MIT |  |
| `symbol-tree` | 3.2.4 | MIT |  |
| `synckit` | 0.11.11 | MIT |  |
| `tailwindcss` | 3.4.19 | MIT |  |
| `tailwindcss/node_modules/chokidar` | 3.6.0 | MIT |  |
| `tailwindcss/node_modules/jiti` | 1.21.7 | MIT |  |
| `tailwindcss/node_modules/readdirp` | 3.6.0 | MIT |  |
| `test-exclude/node_modules/glob/node_modules/balanced-match` | 1.0.2 | MIT |  |
| `test-exclude/node_modules/glob/node_modules/brace-expansion` | 2.1.7 | MIT |  |
| `thenify` | 3.3.1 | MIT |  |
| `thenify-all` | 1.6.0 | MIT |  |
| `thread-stream` | 3.1.0 | MIT |  |
| `tinyglobby` | 0.2.15 | MIT |  |
| `tinyglobby/node_modules/fdir` | 6.5.0 | MIT |  |
| `tinyglobby/node_modules/picomatch` | 4.0.7 | MIT |  |
| `tldts` | 6.1.86 | MIT |  |
| `tldts-core` | 6.1.86 | MIT |  |
| `to-buffer` | 1.2.2 | MIT |  |
| `to-regex-range` | 5.0.1 | MIT |  |
| `toggle-selection` | 1.0.6 | MIT |  |
| `tr46` | 5.1.1 | MIT |  |
| `traverse` | 0.6.11 | MIT |  |
| `tree-sitter` | 0.21.1 | MIT |  |
| `tree-sitter-json` | 0.24.8 | MIT |  |
| `ts-api-utils` | 2.5.0 | MIT |  |
| `ts-jest` | 29.4.15 | MIT |  |
| `ts-mixer` | 6.0.4 | MIT |  |
| `tsconfig-paths` | 3.15.0 | MIT |  |
| `tsconfig-paths/node_modules/json5` | 1.0.2 | MIT |  |
| `tsconfig-paths/node_modules/strip-bom` | 3.0.0 | MIT |  |
| `tsx` | 4.20.6 | MIT |  |
| `tsyringe` | 4.10.0 | MIT |  |
| `type-check` | 0.4.0 | MIT |  |
| `type-detect` | 4.0.8 | MIT |  |
| `typed-array-buffer` | 1.0.3 | MIT |  |
| `typed-array-byte-length` | 1.0.3 | MIT |  |
| `typed-array-byte-offset` | 1.0.4 | MIT |  |
| `typed-array-length` | 1.0.7 | MIT |  |
| `typedarray.prototype.slice` | 1.0.5 | MIT |  |
| `types-ramda` | 0.30.1 | MIT |  |
| `typescript-eslint` | 8.72.0 | MIT |  |
| `unbox-primitive` | 1.1.0 | MIT |  |
| `uncrypto` | 0.1.3 | MIT |  |
| `undici-types` | 6.21.0 | MIT |  |
| `unraw` | 3.0.0 | MIT |  |
| `unrs-resolver` | 1.12.2 | MIT |  |
| `update-browserslist-db` | 1.3.4 | MIT |  |
| `url-parse` | 1.5.10 | MIT |  |
| `use-sync-external-store` | 1.6.0 | MIT |  |
| `util-deprecate` | 1.0.2 | MIT |  |
| `valibot` | 1.4.2 | MIT |  |
| `w3c-xmlserializer` | 5.0.0 | MIT |  |
| `web-tree-sitter` | 0.24.5 | MIT |  |
| `whatwg-encoding` | 3.1.1 | MIT |  |
| `whatwg-encoding/node_modules/iconv-lite` | 0.6.3 | MIT |  |
| `whatwg-mimetype` | 4.0.0 | MIT |  |
| `whatwg-url` | 14.2.0 | MIT |  |
| `which-boxed-primitive` | 1.1.1 | MIT |  |
| `which-builtin-type` | 1.2.1 | MIT |  |
| `which-collection` | 1.0.2 | MIT |  |
| `which-typed-array` | 1.1.19 | MIT |  |
| `word-wrap` | 1.2.5 | MIT |  |
| `wordwrap` | 1.0.0 | MIT |  |
| `wrap-ansi` | 8.1.0 | MIT |  |
| `wrap-ansi-cjs` | 7.0.0 | MIT |  |
| `wrap-ansi-cjs/node_modules/emoji-regex` | 8.0.0 | MIT |  |
| `wrap-ansi-cjs/node_modules/string-width` | 4.2.3 | MIT |  |
| `wrap-ansi/node_modules/ansi-regex` | 6.4.0 | MIT |  |
| `wrap-ansi/node_modules/ansi-styles` | 6.2.3 | MIT |  |
| `wrap-ansi/node_modules/strip-ansi` | 7.2.0 | MIT |  |
| `ws` | 8.22.0 | MIT |  |
| `xml` | 1.0.1 | MIT |  |
| `xml-but-prettier` | 1.0.1 | MIT |  |
| `xmlchars` | 2.2.0 | MIT |  |
| `yargs` | 17.7.3 | MIT |  |
| `yargs/node_modules/emoji-regex` | 8.0.0 | MIT |  |
| `yargs/node_modules/string-width` | 4.2.3 | MIT |  |
| `yocto-queue` | 0.1.0 | MIT |  |
| `zeptomatch` | 2.1.0 | MIT |  |
| `zod` | 4.1.13 | MIT |  |
| `zod-validation-error` | 4.0.2 | MIT |  |
| `zustand` | 4.5.7 | MIT |  |
| `@visx/vendor` | 4.0.0-alpha.0 | MIT and ISC |  |
| `@csstools/color-helpers` | 5.1.0 | MIT-0 |  |
| `axe-core` | 4.14.0 | MPL-2.0 |  |
| `argparse` | 2.0.1 | Python-2.0 |  |
| `big-integer` | 1.6.52 | Unlicense |  |
| `postgres` | 3.4.7 | Unlicense |  |
| `robust-predicates` | 3.0.3 | Unlicense |  |
| `zenscroll` | 4.0.2 | Unlicense |  |
