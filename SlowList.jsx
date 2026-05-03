// 📘 Definition (English):
// SlowList renders a large list and uses optimization hooks.

// 📗 Roman Urdu:
// Ye component heavy list render karta hai aur optimization apply karta hai.

// ⭐ Key Points:
// 1. useMemo use hota hai
// 2. useCallback function optimize karta hai
// 3. Large data handle karta hai
// 4. Performance improve hoti hai
// 5. Re-render control hota hai

import React, { useState, useMemo, useCallback } from "react";
import ListItem from "./ListItem"; // ✅ same folder

function SlowList() {
  const [count, setCount] = useState(0);

  // ✅ Optimized list (100 items for testing)
  const numbers = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => i);
  }, []);

  // ✅ Optimized function
  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <button onClick={handleClick}>Clicked {count}</button>

      {numbers.map((num) => (
        <ListItem key={num} value={num} />
      ))}
    </div>
  );
}

export default SlowList;