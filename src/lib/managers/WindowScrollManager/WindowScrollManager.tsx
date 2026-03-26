"use client";

import { useEffect, useEffectEvent, useRef } from "react";

import { edges } from "@/lib/constants/general";
import { useScrollActions, useScrollDir, useScrollMargin, useScrollXEdge } from "@/stores/useScrollStore";

const WindowScrollManager = () => {
  const { updateStore: updateScrollStore } = useScrollActions();
  const scrollDir = useScrollDir();
  const margin = useScrollMargin();
  const xEdge = useScrollXEdge();

  const lastScrollCoords = useRef(0);

  const handleScroll = useEffectEvent((e: any) => {
    if (!e.isTrusted) {
      return;
    }
    const currScroll = window.scrollY + window.innerHeight;
    const isBottom = (document.body.scrollHeight - currScroll) <= margin;
    const isTop = window.scrollY === 0;
    let dir = scrollDir;
    const dy = lastScrollCoords.current - window.scrollY;
    lastScrollCoords.current = Math.abs(window.scrollY);
    if (dy >= 0) {
      dir = edges.TOP;
    } else if (dy < 0) {
      dir = edges.BOTTOM;
    }
    if (isBottom && xEdge !== edges.BOTTOM) {
      updateScrollStore("xEdge", edges.BOTTOM);
    }
    if (isTop && xEdge !== edges.TOP) {
      updateScrollStore("xEdge", edges.TOP);
    }
    if (scrollDir !== dir) {
      updateScrollStore("dir", dir);
    }
  });


  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
};

export default WindowScrollManager;
