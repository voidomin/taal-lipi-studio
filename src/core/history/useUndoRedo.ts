import { useCallback, useRef, useState } from 'react';
import { TablaComposition } from '../../db/schema';

interface HistoryStack {
  past: TablaComposition[];
  future: TablaComposition[];
}

export function useCompositionHistory(
  onPersist: (comp: TablaComposition) => void
) {
  const stacksRef = useRef<Map<string, HistoryStack>>(new Map());
  const [, bumpVersion] = useState(0);

  const recordAndSave = useCallback(
    (previous: TablaComposition, next: TablaComposition) => {
      const stack = stacksRef.current.get(next.id) ?? { past: [], future: [] };
      stack.past = [...stack.past.slice(-29), previous];
      stack.future = [];
      stacksRef.current.set(next.id, stack);
      onPersist(next);
      bumpVersion((v) => v + 1);
    },
    [onPersist]
  );

  const canUndo = (compId?: string | null): boolean => {
    if (!compId) return false;
    return (stacksRef.current.get(compId)?.past.length ?? 0) > 0;
  };

  const canRedo = (compId?: string | null): boolean => {
    if (!compId) return false;
    return (stacksRef.current.get(compId)?.future.length ?? 0) > 0;
  };

  const undo = useCallback(
    (current: TablaComposition | null) => {
      if (!current) return;
      const stack = stacksRef.current.get(current.id);
      if (!stack || stack.past.length === 0) return;
      const prev = stack.past[stack.past.length - 1];
      stack.past = stack.past.slice(0, -1);
      stack.future = [current, ...stack.future.slice(0, 29)];
      onPersist(prev);
      bumpVersion((v) => v + 1);
    },
    [onPersist]
  );

  const redo = useCallback(
    (current: TablaComposition | null) => {
      if (!current) return;
      const stack = stacksRef.current.get(current.id);
      if (!stack || stack.future.length === 0) return;
      const next = stack.future[0];
      stack.future = stack.future.slice(1);
      stack.past = [...stack.past, current];
      onPersist(next);
      bumpVersion((v) => v + 1);
    },
    [onPersist]
  );

  return { recordAndSave, canUndo, canRedo, undo, redo };
}
