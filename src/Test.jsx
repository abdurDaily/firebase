import { useSelector, useDispatch } from "react-redux";

let Test = () => {
    let count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch();


    return(
    <>
       <h1>Result:  {count}</h1> 
       <button onClick={() => dispatch(decrement())}>Decrement</button>   
    </>
    )
}

export default Test;