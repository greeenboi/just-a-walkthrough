import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const core = await import("just-a-walkthrough/core");
assert.equal(typeof core.startWalkthrough, "function");
assert.equal(typeof core.registerTour, "function");

const coreCjs = require("just-a-walkthrough/core");
assert.equal(typeof coreCjs.startWalkthrough, "function");
const coreTypes = await readFile(
	new URL("../dist/types/core.d.ts", import.meta.url),
	"utf8",
);
assert.match(coreTypes, /walkthrough/);
const coreEsmSource = await readFile(
	new URL("../dist/core.js", import.meta.url),
	"utf8",
);
const coreCjsSource = await readFile(
	new URL("../dist/core.cjs", import.meta.url),
	"utf8",
);
assert.doesNotMatch(coreEsmSource, /from\s*["']react(?:-dom)?["']/);
assert.doesNotMatch(coreCjsSource, /require\(["']react(?:-dom)?["']\)/);

const react = await import("just-a-walkthrough/react");
assert.equal(typeof react.WalkthroughProvider, "function");
assert.equal(typeof react.WalkthroughDevPanel, "function");
const reactCjs = require("just-a-walkthrough/react");
assert.equal(typeof reactCjs.WalkthroughProvider, "function");
const reactTypes = await readFile(
	new URL("../dist/types/react.d.ts", import.meta.url),
	"utf8",
);
assert.match(reactTypes, /react-provider/);

const debug = await import("just-a-walkthrough/debug");
assert.equal(typeof debug.enableDebug, "function");
assert.equal(
	typeof require("just-a-walkthrough/debug").enableDebug,
	"function",
);

const root = await import("just-a-walkthrough");
assert.equal(typeof root.startWalkthrough, "function");
assert.equal(typeof root.WalkthroughProvider, "function");
const rootCjs = require("just-a-walkthrough");
assert.equal(typeof rootCjs.startWalkthrough, "function");
