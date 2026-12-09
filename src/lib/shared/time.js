/**
 * 时间工具
 *
 * 独立成文件的原因：scheduler 需要它，但 scheduler 不应该依赖
 * shared/utils.js —— 那个模块原本混装了 reconciler 的 flags/lane 和 renderer 的 updateNode。
 *
 * @returns 返回当前时间
 * 关于 performance API 的说明，可以参阅:
 * https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/now
 */
export const getCurrentTime = () =>
	typeof performance === "object" && typeof performance.now === "function"
		? performance.now()
		: Date.now();
