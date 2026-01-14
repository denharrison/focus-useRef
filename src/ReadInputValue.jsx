import { useRef } from "react";

const ReadInputValue = () => {

    const userInputValue = useRef(null)

    const gettingInputValue = (event) => {

        userInputValue.current = event.target.value

    }

      return (
        <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
          <input placeholder="Введи текст" onChange={gettingInputValue}/>
          <button onClick={() => console.log(userInputValue.current)}>Считать значение</button>
        </div>
      );

}

export default ReadInputValue