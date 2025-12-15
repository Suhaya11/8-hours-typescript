import { ChangeEvent, ReactNode, useReducer } from "react";

const enum REDUCER_ACTION_TYPE {
  INCREMENT,
  DECREMENT,
  input_text,
  User,
  MY_ARRAY,
}
type reducerAction = {
  type: REDUCER_ACTION_TYPE;
  payload?: string;
  myUser?: object;
  myArray?: object;
};
const initState = {
  count: 0,
  text: "",
  user: {
    name: "sulaiman",
    age: 22,
    language: "Typescript",
    status: "not Competed",
  },
  array: ["sulaiman", 1082, false],
};
const reducer = (
  state: typeof initState,
  action: reducerAction
): typeof initState => {
  switch (action.type) {
    case REDUCER_ACTION_TYPE.INCREMENT:
      return { ...state, count: state.count + 1 };
    case REDUCER_ACTION_TYPE.DECREMENT:
      return { ...state, count: state.count - 1 };
    case REDUCER_ACTION_TYPE.input_text:
      return { ...state, text: action.payload ?? "" };
    case REDUCER_ACTION_TYPE.MY_ARRAY:
      return { ...state, array: [...state.array, (state.array[-1] = true)] };

    case REDUCER_ACTION_TYPE.User:
      return {
        ...state,
        user: {
          ...state.user,
          status: "completed",
        },
      };
    default:
      throw new Error();
  }
};

type childrenType = {
  children: (num: number) => ReactNode;
};
const Counter = ({ children }: childrenType) => {
  const [state, dispatch] = useReducer(reducer, initState);
  const increment = () => dispatch({ type: REDUCER_ACTION_TYPE.INCREMENT });
  const decrement = () => dispatch({ type: REDUCER_ACTION_TYPE.DECREMENT });
  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: REDUCER_ACTION_TYPE.input_text, payload: e.target.value });
  };
  const dispatchUser = () =>
    dispatch({ type: REDUCER_ACTION_TYPE.User, myUser: { ...state.user } });
  const dispatchArray = () => {
    dispatch({
      type: REDUCER_ACTION_TYPE.MY_ARRAY,
      myArray: [...state.array],
    });
  };
  console.log([...state.array]);
  return (
    <>
      <h1>{children(state.count)}</h1>
      <div>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <h2 onClick={() => dispatchArray()}>show array</h2>
        <input type="text" onChange={handleInput} />
        <h1 onClick={dispatchUser} style={{ fontSize: "3rem" }}>
          {state.text}
        </h1>
      </div>
    </>
  );
};

export default Counter;
