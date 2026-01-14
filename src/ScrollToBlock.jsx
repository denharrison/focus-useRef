import { useRef } from "react";

const ScrollToBlock = () => {

    const userGoal = useRef(null)

    const rollToGoal = () => {

      userGoal.current.scrollIntoView({ behavior: "smooth" });  

    }

    return (
      <>
        <div style={{ display: "grid", gap: 16 }}>
          <button onClick={rollToGoal}>Прокрутить к цели</button>

          <div style={{ height: 400, border: "1px dashed #ccc" }}>Контент</div>

          <div style={{ height: 400, border: "1px dashed #ccc" }}>Контент</div>

          <div ref={userGoal} style={{ padding: 24, border: "2px solid black" }}>Цель</div>
        </div>
      </>
    );

}

export default ScrollToBlock