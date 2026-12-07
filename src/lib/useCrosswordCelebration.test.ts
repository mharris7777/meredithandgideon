import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCrosswordCelebration } from './useCrosswordCelebration';
import { STORAGE_KEY } from './crossword';

beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); vi.setSystemTime(new Date('2026-12-07T12:00:00Z')); });
afterEach(() => vi.useRealTimers());
describe('crossword completion celebration', () => {
  it('waits for a correct completion, freezes elapsed time, and celebrates once per puzzle', () => {
    const { result, rerender } = renderHook(({ complete }) => useCrosswordCelebration(complete), { initialProps: { complete: false } });
    act(() => result.current.begin());
    act(() => vi.advanceTimersByTime(125000));
    expect(result.current.open).toBe(false);
    rerender({ complete: true });
    expect(result.current.open).toBe(true);
    expect(result.current.elapsed).toBe(125);
    act(() => { result.current.setOpen(false); vi.advanceTimersByTime(10000); });
    rerender({ complete: false });
    act(() => result.current.begin());
    rerender({ complete: true });
    expect(result.current.open).toBe(false);
    expect(result.current.elapsed).toBe(125);
    act(() => result.current.reset());
    rerender({ complete: false });
    act(() => result.current.begin());
    act(() => vi.advanceTimersByTime(6000));
    rerender({ complete: true });
    expect(result.current.elapsed).toBe(6);
    expect(result.current.open).toBe(true);
  });
  it('uses the ranked attempt start, including breaks', () => {
    const start = Date.now() - 301000;
    const { result, rerender } = renderHook(({ complete }) => useCrosswordCelebration(complete, start), { initialProps: { complete: false } });
    act(() => result.current.begin());
    rerender({ complete: true });
    expect(result.current.elapsed).toBe(301);
  });
  it('resumes the casual timer after a reload and does not celebrate restored solved answers', () => {
    localStorage.setItem(`${STORAGE_KEY}-started-at`, String(Date.now() - 65000));
    const restored = renderHook(() => useCrosswordCelebration(true));
    expect(restored.result.current.open).toBe(false);
    restored.unmount();
    const { result, rerender } = renderHook(({ complete }) => useCrosswordCelebration(complete), { initialProps: { complete: false } });
    act(() => result.current.begin());
    rerender({ complete: true });
    expect(result.current.elapsed).toBe(65);
  });
});
