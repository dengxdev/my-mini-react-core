/**
 * Lane 模型（简化版）
 *
 * 属于 reconciler 层：描述一次更新的优先级。
 * 数值越小优先级越高（见 ReactFiberWorkLoop 中 lane < currentRenderLane 的打断判断）。
 *
 * 注意：这里是 React 18 完整 Lane 模型（31 位位运算）的简化版，
 * 仅保留两条 lane，未实现 lane 合并、过期、饥饿提升等机制。
 */

export const NoLane = 0;
export const SyncLane = 1; // 001  同步优先级：flushSync、原生事件
export const DefaultLane = 2; // 010  默认优先级：普通 setState

/** @type {number} 当前更新使用的 lane，用于在 dispatch 阶段判断优先级 */
export let currentUpdateLane = DefaultLane;

export function setCurrentUpdateLane(lane) {
	currentUpdateLane = lane;
}
