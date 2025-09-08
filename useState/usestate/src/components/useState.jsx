import React, { useState } from "react";

const UseState = () => {
  const [myNum, setMyNum] = useState(0);

  return (
    <>
      <div className="center_div">
        <p className="counter-value">{myNum}</p>
        <div className="button-row">
          <button
            className="button2"
            onClick={() => setMyNum(myNum + 1)}
            aria-label="Increment"
          >
            +
          </button>
          <button
            className="button2"
            onClick={() => (myNum > 0 ? setMyNum(myNum - 1) : setMyNum(0))}
            aria-label="Decrement"
          >
            -
          </button>
        </div>
      </div>
    </>
  );
};

export default UseState;