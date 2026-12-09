import { describe, it, expect, beforeAll } from 'vitest';
import { renderWithHooks, useState, useReducer, useEffect, useLayoutEffect } from '../lib/reconciler/hooks/ReactFiberHooks.js';
import { setHostConfig } from '../lib/reconciler/workloop/ReactFiberHostConfig.js';

// 本文件只测 Hooks 的纯逻辑，不涉及真实 DOM。
// 但 dispatch 会触发调度并最终走到 commit 阶段，需要宿主能力。
// 这里注入一个 no-op 宿主：既避免依赖 jsdom，
// 也顺带验证了 reconciler 确实不依赖具体宿主实现（HostConfig 可替换）。
const noopInstance = { __noop: true };
beforeAll(() => {
  setHostConfig({
    createInstance: () => noopInstance,
    createTextInstance: () => noopInstance,
    commitUpdate: () => {},
    appendChild: () => {},
    removeChild: () => {},
  });
});

describe('hooks', () => {
  it('useState mount 阶段应该返回初始值', () => {
    const fiber = { alternate: null };
    renderWithHooks(fiber);

    function Component() {
      const [count] = useState(42);
      return count;
    }

    const result = Component();
    expect(result).toBe(42);
    expect(fiber.memoizedState.memoizedState).toBe(42);
  });

  it('useState update 阶段应该从 alternate 复用 queue', () => {
    // 构造一个已经 mount 过的 fiber
    const current = {
      memoizedState: {
        memoizedState: 10,
        queue: { pending: null, lastRenderedState: 10 },
        next: null,
      },
    };
    const fiber = { alternate: current };
    renderWithHooks(fiber);

    function Component() {
      const [count] = useState(0);
      return count;
    }

    const result = Component();
    expect(result).toBe(10);
  });

  it('useReducer 应该支持函数式更新', () => {
    const fiber = { alternate: null };
    renderWithHooks(fiber);

    function Component() {
      const [count, dispatch] = useReducer(null, 5);
      return { count, dispatch };
    }

    const { dispatch } = Component();

    // 模拟 mount → update 的切换：把本轮构建的 hook 链表挂到 alternate 上，
    // 否则第二次 render 仍会走 mount 分支（alternate 为 null），重建 queue 导致 update 丢失
    fiber.alternate = { memoizedState: fiber.memoizedState };

    // 模拟 dispatch 一个函数式更新
    dispatch((prev) => prev + 1);

    // 重新 render，消费 pending update
    renderWithHooks(fiber);
    const { count } = Component();
    expect(count).toBe(6);
  });

  it('hook 类型错位应该抛错', () => {
    // 第一次 render：useState
    const fiber1 = { alternate: null };
    renderWithHooks(fiber1);
    function Component1() {
      useState(0);
      return null;
    }
    Component1();

    // 第二次 render：useEffect（模拟 hooks 顺序变化）
    const current = { memoizedState: fiber1.memoizedState };
    const fiber2 = { alternate: current };
    renderWithHooks(fiber2);
    function Component2() {
      useEffect(() => {}, []);
      return null;
    }

    expect(() => Component2()).toThrow('Hook structure mismatch');
  });

  it('useLayoutEffect 应该标记为 Layout tag', () => {
    const fiber = { alternate: null, updateQueue: null };
    renderWithHooks(fiber);

    function Component() {
      useLayoutEffect(() => {}, []);
      return null;
    }
    Component();

    expect(fiber.updateQueue.lastEffect.tag).toBe(32 | 64); // Layout | HasEffect = 96
  });

  it('useEffect 应该标记为 Passive tag', () => {
    const fiber = { alternate: null, updateQueue: null };
    renderWithHooks(fiber);

    function Component() {
      useEffect(() => {}, []);
      return null;
    }
    Component();

    expect(fiber.updateQueue.lastEffect.tag).toBe(16 | 64); // Passive | HasEffect = 80
  });
});
