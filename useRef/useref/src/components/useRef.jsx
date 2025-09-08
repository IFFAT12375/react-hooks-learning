import React, { useRef } from 'react';

function UseRef() {
  // 1. Create a ref object
  const inputRef = useRef(null);

  const handleClick = () => {
    // 3. Access the DOM element via `inputRef.current`
    // and call its native focus() method.
    inputRef.current.focus();

    // You can also read its value (though for inputs, usually use state)
    // console.log(inputRef.current.value);
  };

  return (
    <div>
      {/* 2. Attach the ref object to the JSX element using the `ref` attribute */}
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Focus the input</button>
    </div>
  );
}

export default UseRef;