/**
 * react 包的公共出口
 *
 * 这一层只做 re-export，不含任何实现：
 * - Component 基类在本包内（React.js）
 * - Hooks 的实现在 reconciler/hooks/ReactFiberHooks.js
 *
 * 这样 reconciler 内部就可以直接依赖 hooks 实现，
 * 而不必绕道 react 包，从而消除 reconciler → react → reconciler 的循环依赖。
 */

export { default as React, default } from "./React.js";
export { Component } from "./React.js";
export {
	useState,
	useReducer,
	useEffect,
	useLayoutEffect,
	useMemo,
	useCallback,
	flushSync,
	batchedUpdates,
} from "../reconciler/hooks/ReactFiberHooks.js";
