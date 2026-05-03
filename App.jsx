// 📘 Definition (English):
// App component connects optimized components.

// 📗 Roman Urdu:
// Ye main component hai jo optimized list ko render karta hai.

// ⭐ Key Points:
// 1. Main component
// 2. Lazy loading use hota hai
// 3. Performance improve hoti hai
// 4. Components ko manage karta hai
// 5. Entry point UI

import React, { Suspense, lazy } from "react";

// Lazy loading component
const SlowList = lazy(() => import("./SlowList"));

function App() {
  return (
    <div>
      <h1>Week 10 - Performance Optimization</h1>

      {/* Suspense fallback */}
      <Suspense fallback={<p>Loading...</p>}>
        <SlowList />
      </Suspense>
    </div>
  );
}

export default App;