import React, { useEffect, useState } from "react";

function RatingBar({ rating }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (rating !== "N/A") setTimeout(() => setWidth((parseFloat(rating)/10)*100), 100);
  }, [rating]);

  return (
    <div className="mt-2">
      <p className="text-sm font-semibold">IMDb Rating: {rating}</p>
      <div className="h-2 bg-gray-700 rounded">
        <div className="h-2 bg-yellow-500 rounded transition-all duration-1000" style={{ width: `${width}%` }}></div>
      </div>
    </div>
  );
}

export default RatingBar;
