"use client";
import { Tab } from "@headlessui/react";

export default function Tabs({
  tabs,
  components,
}: {
  tabs: string[];
  components: React.ReactNode[];
}) {
  return (
    <Tab.Group>
      <Tab.List className="flex space-x-2 border-b mb-4">
        {tabs.map((tab, i) => (
          <Tab
            key={i}
            className={({ selected }) =>
              `px-4 py-2 transition font-semibold rounded-t ${
                selected
                  ? "bg-brand text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
              }`
            }
          >
            {tab}
          </Tab>
        ))}
      </Tab.List>
      <Tab.Panels>
        {components.map((Comp, i) => (
          <Tab.Panel key={i}>{Comp}</Tab.Panel>
        ))}
      </Tab.Panels>
    </Tab.Group>
  );
}
