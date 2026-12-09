/**
 * 类组件更新器（updater）
 *
 * 类组件实例的 setState 不应该知道 reconciler 的存在。
 * 这里由 reconciler 提供一个 updater 对象，在类实例 mount 时注入到实例上，
 * setState 只负责把 payload 推入队列，再把调度职责交给 updater。
 *
 * 这样做的收益：
 * 1. `react` 包不再需要 import 任何 reconciler / batch 模块
 * 2. 不再依赖"renderer 被 import 过"这种隐式副作用（原来是挂在 Component._updater 上）
 */

import scheduleUpdateOnFiber from "./ReactFiberWorkLoop";
import { enqueueUpdate } from "../../shared/batch";

export const classComponentUpdater = {
	/**
	 * @param {Object} fiber 发起 setState 的类组件所在 fiber
	 */
	enqueueSetState(fiber) {
		// 统一入队，由微任务批处理合并为一次渲染
		enqueueUpdate(() => scheduleUpdateOnFiber(fiber));
	},
};
