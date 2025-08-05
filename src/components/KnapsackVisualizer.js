"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, Sun, Moon, RotateCcw } from "lucide-react";

const items = [
  { id: 1, weight: 7, value: 14, label: "7kg\n14$" },
  { id: 2, weight: 5, value: 10, label: "5kg\n10$" },
  { id: 3, weight: 2, value: 4, label: "2kg\n4$" }
];

const CAPACITY = 10;

export default function KnapsackVisualizer() {
  const [selectedItems, setSelectedItems] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [justTriedExceeding, setJustTriedExceeding] = useState(null);
  
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  
  const resetSelection = () => {
    setSelectedItems([]);
    setJustTriedExceeding(null);
  };

  const toggleItem = (itemId) => {
    setSelectedItems(prev => {
      if (prev.includes(itemId)) {
        // Remove item if already selected
        setJustTriedExceeding(null);
        return prev.filter(id => id !== itemId);
      } else {
        // Add item only if less than 2 items are selected
        if (prev.length < 2) {
          // Check if adding this item would exceed capacity
          const newSelection = [...prev, itemId];
          const totals = calculateTotals(newSelection);
          
          if (totals.weight > CAPACITY) {
            // Show vibration effect and don't add item
            setJustTriedExceeding(itemId);
            setTimeout(() => setJustTriedExceeding(null), 500);
            return prev;
          }
          
          setJustTriedExceeding(null);
          return [...prev, itemId];
        }
        return prev; // Don't add if already 2 items selected
      }
    });
  };

  const calculateTotals = (itemIds) => {
    return itemIds.reduce(
      (acc, id) => {
        const item = items.find(i => i.id === id);
        return {
          weight: acc.weight + item.weight,
          value: acc.value + item.value
        };
      },
      { weight: 0, value: 0 }
    );
  };

  const currentTotals = calculateTotals(selectedItems);
  const isValidSelection = currentTotals.weight <= CAPACITY;

  return (
    <div className={cn(
      "min-h-screen transition-all duration-300",
      isDarkMode 
        ? "dark bg-white text-black" 
        : "bg-black text-white"
    )}>
      <div className="w-full space-y-4">
        {/* Header */}
        <div className="relative p-4">
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            {/* Reset Button */}
            <button
              onClick={resetSelection}
              className={cn(
                "inline-flex items-center justify-center h-10 w-10 rounded-md transition-all duration-200",
                isDarkMode
                  ? "bg-white text-black hover:bg-black hover:text-white"
                  : "bg-black text-white hover:bg-white hover:text-black"
              )}
              style={{
                border: isDarkMode ? "4px solid #000000" : "4px solid #ffffff"
              }}
              aria-label="Reset selection"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={cn(
                "inline-flex items-center justify-center h-10 w-10 rounded-md transition-all duration-200",
                isDarkMode
                  ? "bg-white text-black hover:bg-black hover:text-white"
                  : "bg-black text-white hover:bg-white hover:text-black"
              )}
              style={{
                border: isDarkMode ? "4px solid #000000" : "4px solid #ffffff"
              }}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
          
          <div className="text-center space-y-2">
            <h1 className={cn(
              "text-2xl sm:text-3xl font-semibold tracking-tight",
              isDarkMode ? "text-black" : "text-white"
            )}>
              Knapsack Problem
            </h1>
            <p className={cn(
              "text-base sm:text-lg",
              isDarkMode ? "text-black" : "text-white"
            )}>
              Which 2 blocks would you add to make max profit?
            </p>
          </div>
        </div>

        {/* Problem Setup */}
        <div className="grid grid-cols-2 items-start h-full">
          {/* Items Selection */}
          <div className="space-y-4 sm:space-y-6 p-2">
            <h2 className={cn(
              "text-lg sm:text-xl font-semibold",
              isDarkMode ? "text-black" : "text-white"
            )}>
              Available Items
            </h2>
            <div className="flex flex-col items-start space-y-3">
              {items.map((item) => {
                const isSelected = selectedItems.includes(item.id);
                const isVibratingRed = justTriedExceeding === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={cn(
                      "w-28 h-20 sm:w-32 sm:h-24 transition-all duration-200",
                      "flex flex-col items-center justify-center text-center",
                      "hover:opacity-80 focus:outline-none focus:ring-2",
                      "relative",
                      isVibratingRed && "vibrate",
                      isSelected
                        ? isDarkMode 
                          ? "bg-white text-black focus:ring-black"
                          : "bg-black text-white focus:ring-white"
                        : isDarkMode
                        ? "bg-white text-black focus:ring-black"
                        : "bg-black text-white focus:ring-white"
                    )}
                    style={{
                      border: isVibratingRed
                        ? "4px solid #ef4444"
                        : isDarkMode ? "4px solid #000000" : "4px solid #ffffff"
                    }}
                    aria-pressed={isSelected}
                  >
                    {isSelected && (
                      <CheckCircle2 className={cn(
                        "absolute -top-2 -right-2 h-5 w-5 rounded-full",
                        isDarkMode ? "bg-white text-black" : "bg-black text-white"
                      )} />
                    )}
                    <div className="space-y-1">
                      <div className="font-mono text-sm sm:text-lg font-semibold">
                        {item.weight}kg
                      </div>
                      <div className="font-mono text-lg sm:text-xl font-semibold">
                        {item.value}$
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Knapsack Visualization */}
          <div className="space-y-4 sm:space-y-6 p-2">
            <h2 className={cn(
              "text-lg sm:text-xl font-semibold",
              isDarkMode ? "text-black" : "text-white"
            )}>
              Knapsack
            </h2>
            
            {/* Knapsack Container */}
            <div className="relative">
              {/* Cylinder shape */}
              <div className="w-30 h-72 sm:w-48 sm:h-80 mx-auto relative">
                {/* Top ellipse */}
                <div 
                  className="absolute top-0 left-0 w-full h-8 rounded-full"
                  style={{
                    border: isDarkMode ? "6px solid #000000" : "6px solid #ffffff",
                    borderBottom: "none",
                    backgroundColor: isDarkMode ? "#ffffff" : "#000000"
                  }}
                ></div>
                
                {/* Cylinder body */}
                <div 
                  className="absolute top-4 left-0 w-full h-64 sm:h-72 flex flex-col justify-end p-2 sm:p-4"
                  style={{
                    borderLeft: isDarkMode ? "6px solid #000000" : "6px solid #ffffff",
                    borderRight: isDarkMode ? "6px solid #000000" : "6px solid #ffffff",
                    borderBottom: isDarkMode ? "6px solid #000000" : "6px solid #ffffff",
                    backgroundColor: isDarkMode ? "#ffffff" : "#000000"
                  }}
                >
                  {/* Items in knapsack */}
                  <div className="space-y-4 pb-4">
                    {selectedItems.map((itemId) => {
                      const item = items.find(i => i.id === itemId);
                      return (
                        <div
                          key={itemId}
                          className={cn(
                            "p-2 rounded text-center text-sm font-mono",
                            isDarkMode
                              ? "bg-white text-black"
                              : "bg-black text-white"
                          )}
                          style={{
                            height: `${(item.weight / CAPACITY) * 120}px`,
                            minHeight: "45px",
                            border: isDarkMode ? "4px solid #000000" : "4px solid #ffffff"
                          }}
                        >
                          <div className="font-semibold">{item.weight}kg</div>
                          <div className="text-xs">${item.value}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              
              {/* Capacity Labels */}
              <div className="mt-3 sm:mt-4 text-center space-y-1">
                <div className={cn(
                  "text-xs sm:text-sm",
                  isDarkMode ? "text-black" : "text-white"
                )}>
                  Original capacity: <span className={cn(
                    "font-mono",
                    isDarkMode ? "text-black" : "text-white"
                  )}>{CAPACITY}kg</span>
                </div>
                <div className={cn(
                  "text-xs sm:text-sm",
                  isDarkMode ? "text-black" : "text-white"
                )}>
                  Remaining capacity: <span className={cn(
                    "font-mono",
                    isDarkMode ? "text-black" : "text-white"
                  )}>
                    {Math.max(0, CAPACITY - currentTotals.weight)}kg
                  </span>
                </div>
                
                {/* Success Message */}
                {selectedItems.length === 2 && isValidSelection && (
                  <div className={cn(
                    "mt-4 p-3 rounded-md text-sm font-semibold",
                    isDarkMode ? "bg-black text-white" : "bg-white text-black"
                  )}
                  style={{
                    border: isDarkMode ? "2px solid #ffffff" : "2px solid #000000"
                  }}>
                    🎉 Perfect! Total value: ${currentTotals.value}
                  </div>
                )}
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 