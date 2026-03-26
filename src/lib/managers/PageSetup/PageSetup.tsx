"use client";

import { useEffect } from "react";

import { edges } from "@/lib/constants/general";
import { useClientActions } from "@/stores/useClientStore";
import { useScrollActions } from "@/stores/useScrollStore";

const PageSetup = ({ pageKey }: { pageKey?: string }) => {
  const { setField } = useClientActions();
  const { updateStore: updateScrollStore } = useScrollActions();

  useEffect(() => {
    setField("activePage", pageKey);
    updateScrollStore("dir", edges.TOP);
    return () => {
      setField("activePage", undefined);
    };
  }, [pageKey, setField, updateScrollStore]);

  return null;
};

export default PageSetup;
