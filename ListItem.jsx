// 📘 Definition (English):
// ListItem is memoized component to prevent unnecessary re-renders.

// 📗 Roman Urdu:
// Ye component React.memo se wrap hai taake extra re-render na ho.

// ⭐ Key Points:
// 1. React.memo use hota hai
// 2. Re-render control hota hai
// 3. Performance improve hoti hai
// 4. Pure component jaisa behave karta hai
// 5. Props change par hi render hota hai

import React from "react";

function ListItem({ value }) {

  // ✅ SAFE LOOP (browser freeze avoid)
  for (let i = 0; i < 10000; i++) {
    // intentionally empty
  }

  return <div>Item: {value}</div>;
}

export default React.memo(ListItem);