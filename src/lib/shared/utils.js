/**
 * 通用类型判断工具
 *
 * 该模块只保留与具体分层无关的纯类型判断。
 * - 副作用标记 flags  → reconciler/ReactFiberFlags.js
 * - 优先级 lane       → reconciler/ReactFiberLane.js
 * - 时间获取          → shared/time.js
 * - DOM 属性更新      → renderer/ReactDOMComponent.js
 */

/**
 * 判断参数 s 是否为字符串
 * @param {*} s
 * @returns
 */
export function isStrOrNum(s) {
	return typeof s === "string" || typeof s === "number";
}

/**
 * 判断参数 fn 是否为函数
 * @param {*} fn
 * @returns
 */
export function isFn(fn) {
	return typeof fn === "function";
}

/**
 * 判断参数 s 是否为 undefined
 * @param {*} s
 * @returns
 */
export function isUndefined(s) {
	return s === undefined;
}

/**
 * 判断参数 arr 是否为数组
 * @param {*} arr
 * @returns
 */
export function isArray(arr) {
	// 这个 API 是通过 C++ 来判断数据的数据结构的，所以这个原生 API 就是最合适的 API
	return Array.isArray(arr);
}
