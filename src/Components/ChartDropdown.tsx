"use client";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

interface Props {
  selected: string;
  setSelected: (value: string) => void;
  options: string[];
}

export default function ChartDropdown({
  selected,
  setSelected,
  options,
}: Props) {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button className="inline-flex w-full justify-center rounded-md bg-gray-200 px-4 py-2 text-sm font-medium shadow">
        {selected} <ChevronDownIcon className="w-4 h-4 ml-2" />
      </Menu.Button>
      <Menu.Items className="absolute left-0 mt-2 w-40 origin-top-left bg-white ring-1 ring-black/10 rounded shadow-lg focus:outline-none">
        {options.map((opt) => (
          <Menu.Item key={opt}>
            {({ active }) => (
              <button
                onClick={() => setSelected(opt)}
                className={`w-full text-left px-4 py-2 ${
                  active ? "bg-blue-100" : ""
                }`}
              >
                {opt}
              </button>
            )}
          </Menu.Item>
        ))}
      </Menu.Items>
    </Menu>
  );
}
