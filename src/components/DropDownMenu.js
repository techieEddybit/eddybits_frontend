"use client";

import { useState } from "react";

const DropDownMenu = ({ items, setGenerator }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleButtonClick = () => setIsOpen(!isOpen);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setGenerator(item);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        id="dropdownHoverButton"
        onClick={handleButtonClick}
        className="bg-lightBlue font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center text-white"
        type="button"
      >
        {selectedItem ? selectedItem.name : <p>Select Generator</p>}
        <svg
          className="w-2.5 h-2.5 ms-3"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </button>
      {isOpen && (
        <div
          id="dropdownHover"
          className="absolute right-0 mt-2 z-10 bg-green-500 divide-y divide-white rounded-lg shadow w-44 dark:bg-white"
        >
          <ul
            className="py-2 text-sm text-gray-700 dark:text-gray-200"
            aria-labelledby="dropdownHoverButton"
          >
            {items &&   items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleItemClick(item)}
                  className="w-full text-left px-4 py-2 hover:bg-green-500 text-white"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropDownMenu;
