/**
 * Component 基类
 *
 * 该模块不依赖 reconciler，也不依赖 renderer：
 * setState 只把 payload 推入 fiber 的更新队列，调度职责交给 updater。
 * updater 由 reconciler 在实例 mount 时注入（见 reconciler/ReactFiberClassUpdater.js），
 * 因此 `react` 包可以被任何 renderer 使用，而不必担心渲染器有没有被 import 过。
 */

function Component(props) {
	this.props = props;
	this.state = {};
	this._reactInternalFiber = null; // 用于关联 fiber 对象
	this.updater = null; // 由 reconciler 在 mount 时注入
}
// 由于 Component 本质上是一个函数，所以需要标识类组件
Component.prototype.isReactComponent = true;

Component.prototype.setState = function (partialState) {
	const fiber = this._reactInternalFiber;
	if (!fiber) return;
	// 更新队列
	const updateQueue = fiber.updateQueue || [];
	fiber.updateQueue = updateQueue;
	updateQueue.push({ payload: partialState });

	if (this.updater && this.updater.enqueueSetState) {
		this.updater.enqueueSetState(fiber);
	}
};

const React = {
	Component,
};

export default React;
