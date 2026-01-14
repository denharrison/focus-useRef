import { useRef } from "react";

const IgnoreRepeatedClick = () => {

    const userClickInfoRef = useRef(false)

     const handleClick = () => {
       if(userClickInfoRef.current === true){
        return 
       }
       console.log("Клик обработан");
       userClickInfoRef.current = true
     };

    return <button onClick={handleClick}>Нажми меня</button>;

}

export default IgnoreRepeatedClick