import { useRef } from "react";


const FocusInput = () => {

    const userRef = useRef(null);

    const focusUser = () => {

        userRef.current.focus()
        userRef.current.style.border = "2px solid red";

    }

     return (
       <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
         <input ref={userRef} placeholder="Поле ввода" />
         <button onClick={focusUser}>Сфокусироваться на поле</button>
       </div>
     );

}

export default FocusInput