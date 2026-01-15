import React from "react";

interface StockBadgeProps {
  id: string;
}

export default function StockBadge({ id }: StockBadgeProps) {
  // Default to showing "In Stock" - can be updated to check actual stock
  return (
    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700">
      <span className="text-sm font-medium text-green-800 dark:text-green-300">
        In Stock
      </span>
    </div>
  );
}
