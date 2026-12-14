'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface Box {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export function useDragSelect() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectionBox, setSelectionBox] = useState<Box | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0 || !containerRef.current) return;
    if (e.target !== containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDragging(true);
    setSelectionBox({ startX: x, startY: y, endX: x, endY: y });

    if (!e.shiftKey) {
      setSelectedIds([]);
    }
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!selectionBox || !containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const currentX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const currentY = Math.max(0, Math.min(e.clientY - rect.top, rect.height));

      const updatedBox = { ...selectionBox, endX: currentX, endY: currentY };
      setSelectionBox(updatedBox);

      const boxLeft = Math.min(updatedBox.startX, updatedBox.endX);
      const boxRight = Math.max(updatedBox.startX, updatedBox.endX);
      const boxTop = Math.min(updatedBox.startY, updatedBox.endY);
      const boxBottom = Math.max(updatedBox.startY, updatedBox.endY);

      const newlySelected: string[] = [];
      
      // Automatically find all selectable items inside the container
      const items = container.querySelectorAll<HTMLElement>('[data-selectable-id]');
      
      items.forEach((el) => {
        const id = el.getAttribute('data-selectable-id');
        if (!id) return;

        const itemRect = el.getBoundingClientRect();
        const itemLeft = itemRect.left - rect.left;
        const itemRight = itemRect.right - rect.left;
        const itemTop = itemRect.top - rect.top;
        const itemBottom = itemRect.bottom - rect.top;

        const intersects =
          boxLeft < itemRight &&
          boxRight > itemLeft &&
          boxTop < itemBottom &&
          boxBottom > itemTop;

        if (intersects) {
          newlySelected.push(id);
        }
      });

      setSelectedIds(newlySelected);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setSelectionBox(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, selectionBox]);

  const SelectionBox = () => {
    if (!isDragging || !selectionBox) return null;

    const left = Math.min(selectionBox.startX, selectionBox.endX);
    const top = Math.min(selectionBox.startY, selectionBox.endY);
    const width = Math.abs(selectionBox.startX - selectionBox.endX);
    const height = Math.abs(selectionBox.startY - selectionBox.endY);

    return (
      <div
        style={{ left, top, width, height }}
        className="absolute border border-[#0078d7] bg-[#0078d7]/30 pointer-events-none z-50"
      />
    );
  };

  return {
    containerRef,
    handleMouseDown,
    selectedIds,
    SelectionBox,
  };
}
