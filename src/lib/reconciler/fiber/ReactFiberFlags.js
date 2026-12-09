/**
 * fiber 副作用标记（flags）
 *
 * 属于 reconciler 层的内部协议：render 阶段只打标记，
 * commit 阶段按标记决定对宿主环境做什么操作。
 * renderer 不应直接读写 flags，而应通过 hostConfig 暴露的能力落地副作用。
 */

// 没有任何操作
export const NoFlags = 0b00000000000000000000;
// 节点新增、插入、移动
export const Placement = 0b0000000000000000000010; // 2
// 节点更新属性
export const Update = 0b0000000000000000000100; // 4
// 删除节点
export const Deletion = 0b0000000000000000001000; // 8
// 副作用相关 flags
export const Passive = 0b0000000000000000010000; // 16   useEffect
export const Layout = 0b0000000000000000100000; // 32   useLayoutEffect
export const HasEffect = 0b0000000000000001000000; // 64
