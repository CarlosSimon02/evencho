"use client";

import { Tabs } from "@mantine/core";
import { useState } from "react";
import classes from "./ScrollableTabs.module.css";
import { useScrollableTabs } from "./useScrollableTabs";

type ScrollableTabsProps = {
  defaultValue?: string;
  value?: string;
  onTabChange?: (value: string) => void;
  children: React.ReactNode;
};

type ScrollableTabsListProps = {
  children: React.ReactNode;
};

type ScrollableTabsPanelProps = {
  value: string;
  children: React.ReactNode;
};

type ScrollableTabsTabProps = {
  value: string;
  children: React.ReactNode;
};

const ScrollableTabsRoot = ({ 
  defaultValue, 
  value, 
  onTabChange, 
  children 
}: ScrollableTabsProps) => {
  const [internalValue, setInternalValue] = useState<string>(defaultValue || "");
  
  const currentValue = value !== undefined ? value : internalValue;

  const handleTabChange = (newValue: string | null) => {
    if (newValue) {
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onTabChange?.(newValue);
    }
  };

  return (
    <Tabs value={currentValue} onChange={handleTabChange}>
      {children}
    </Tabs>
  );
};

const ScrollableTabsList = ({ children }: ScrollableTabsListProps) => {
  const { tabListReference } = useScrollableTabs();

  return (
    <Tabs.List ref={tabListReference} className={classes.list}>
      {children}
    </Tabs.List>
  );
};

const ScrollableTabsTab = ({ value, children }: ScrollableTabsTabProps) => {
  return (
    <Tabs.Tab value={value}>
      {children}
    </Tabs.Tab>
  );
};

const ScrollableTabsPanel = ({ value, children }: ScrollableTabsPanelProps) => {
  return (
    <Tabs.Panel value={value}>
      {children}
    </Tabs.Panel>
  );
};

type ScrollableTabsType = typeof ScrollableTabsRoot & {
  List: typeof ScrollableTabsList;
  Tab: typeof ScrollableTabsTab;
  Panel: typeof ScrollableTabsPanel;
};

const ScrollableTabs = ScrollableTabsRoot as ScrollableTabsType;
ScrollableTabs.List = ScrollableTabsList;
ScrollableTabs.Tab = ScrollableTabsTab;
ScrollableTabs.Panel = ScrollableTabsPanel;

export { ScrollableTabs };

