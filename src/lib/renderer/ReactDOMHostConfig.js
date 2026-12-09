/**
 * DOM 宿主配置：把 renderer 的实现组装成 reconciler 期望的契约形状。
 *
 * 新增宿主能力时，先在 reconciler/ReactFiberHostConfig.js 的注释里声明语义，
 * 再到这里补实现 —— 保证两侧的接口约定始终有单一事实来源。
 */

import {
	createInstance,
	createTextInstance,
	commitUpdate,
	appendChild,
	removeChild,
} from "./ReactDOMComponent";

export const domHostConfig = {
	createInstance,
	createTextInstance,
	commitUpdate,
	appendChild,
	removeChild,
};
