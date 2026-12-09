/**
 * DOM 宿主实现（renderer 层）
 *
 * 这里是与浏览器 DOM 相关的全部操作，对应 reconciler/ReactFiberHostConfig.js 声明的契约。
 * reconciler 只调用契约方法，不感知 document 的存在。
 */

import { isStrOrNum } from "../shared/utils";

/**
 * 创建宿主元素实例
 * @param {string} type 标签名
 * @param {Object} props 初始属性
 * @returns {HTMLElement}
 */
export function createInstance(type, props) {
	const instance = document.createElement(type);
	// 初始属性直接写入（无旧值）
	updateDomProperties(instance, {}, props);
	return instance;
}

/**
 * 创建文本实例
 * @param {string} text 文本内容
 * @returns {Text}
 */
export function createTextInstance(text) {
	return document.createTextNode(text);
}

/**
 * 提交属性更新
 * @param {HTMLElement} instance 真实 DOM 节点
 * @param {Object} prevProps 旧属性
 * @param {Object} nextProps 新属性
 */
export function commitUpdate(instance, prevProps, nextProps) {
	updateDomProperties(instance, prevProps, nextProps);
}

/**
 * 将子节点挂载到父节点
 * @param {HTMLElement} parent 父 DOM 节点
 * @param {Node} child 子 DOM 节点
 */
export function appendChild(parent, child) {
	parent.appendChild(child);
}

/**
 * 从父节点移除子节点
 * @param {HTMLElement} parent 父 DOM 节点
 * @param {Node} child 子 DOM 节点
 */
export function removeChild(parent, child) {
	parent.removeChild(child);
}

/**
 * 更新 DOM 节点上的属性
 * @param {HTMLElement} node 真实的 DOM 节点
 * @param {Object} prevVal 旧属性集合
 * @param {Object} nextVal 新属性集合
 */
function updateDomProperties(node, prevVal, nextVal) {
	// 两个步骤:
	// 1. 对旧值的处理
	// 2. 对新值的处理

	// 对旧值进行处理
	Object.keys(prevVal).forEach((k) => {
		if (k === "children") {
			// 这里需要判断一下 children 是否是字符串
			// 如果是字符串，说明是文本节点，需要将其设置为空字符串
			if (isStrOrNum(prevVal[k])) {
				node.textContent = "";
			}
		} else if (k.startsWith("on")) {
			// 事件属性
			let eventName = k.slice(2).toLowerCase();
			// 注意: 如果是 change 事件，其实绑定的是 input 事件
			if (eventName === "change") {
				eventName = "input";
			}
			// 移除事件
			node.removeEventListener(eventName, prevVal[k]);
		} else {
			// 普通属性，如 id、className，若新值中没有该属性，将其移除
			if (!(k in nextVal)) {
				node[k] = "";
			}
		}
	});
	// 对新值进行处理，流程基本和上面一样，只不过是反着操作
	Object.keys(nextVal).forEach((k) => {
		if (k === "children") {
			// 判断是否是文本节点
			if (isStrOrNum(nextVal[k])) {
				node.textContent = nextVal[k];
			}
		} else if (k.startsWith("on")) {
			// 绑定事件
			let eventName = k.slice(2).toLowerCase();
			if (eventName === "change") {
				eventName = "input";
			}
			node.addEventListener(eventName, nextVal[k]);
		} else {
			// 普通属性
			node[k] = nextVal[k];
		}
	});
}
