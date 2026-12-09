/**
 * 宿主环境契约（HostConfig）
 *
 * 这是 reconciler 与 renderer 之间唯一的接缝：
 * reconciler 只声明"我需要宿主提供哪些能力"，不关心宿主是 DOM、Canvas 还是原生平台。
 * 具体实现由 renderer 在启动时通过 setHostConfig 注入。
 *
 * 依赖方向：renderer → reconciler（单向）。
 * reconciler 内部严禁出现 document / appendChild 之类的宿主 API。
 *
 * 约定：注入必须是显式的（见 renderer/ReactDom.js），
 * 不能依赖"某个模块被 import 过"这种隐式副作用。
 */

/** @type {Object|null} 当前注入的宿主实现 */
let hostConfig = null;

/**
 * 注入宿主实现
 * @param {Object} config 宿主能力实现
 */
export function setHostConfig(config) {
	hostConfig = config;
}

/**
 * 获取当前宿主实现
 * @returns {Object}
 * @throws {Error} 未注入时抛错，避免出现难以定位的 undefined 报错
 */
export function getHostConfig() {
	if (hostConfig === null) {
		throw new Error(
			"HostConfig has not been injected. " +
				"Call setHostConfig() in your renderer (e.g. react-dom) before rendering.",
		);
	}
	return hostConfig;
}
