import {
  ChangeEvent,
  createContext,
  ReactElement,
  useCallback,
  useContext,
  useReducer,
} from "react";

type stateType = {
  count: number;
  text: string;
  user: {
    name: string;
    age: number;
    language: string;
    status: string;
  };
  array: (string | number | boolean)[];
};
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
export const initState: stateType = {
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
const reducer = (state: stateType, action: reducerAction): stateType => {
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

const useCounterContext = (initState: stateType) => {
  const [state, dispatch] = useReducer(reducer, initState);
  const increment = useCallback(
    () => dispatch({ type: REDUCER_ACTION_TYPE.INCREMENT }),
    []
  );
  const decrement = () => dispatch({ type: REDUCER_ACTION_TYPE.DECREMENT });

  const handleInput = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: REDUCER_ACTION_TYPE.input_text, payload: e.target.value });
  }, []);
  const dispatchUser = useCallback(
    () =>
      dispatch({ type: REDUCER_ACTION_TYPE.User, myUser: { ...state.user } }),
    []
  );
  const dispatchArray = useCallback(() => {
    dispatch({
      type: REDUCER_ACTION_TYPE.MY_ARRAY,
      myArray: [...state.array],
    });
  }, []);

  return {
    state,
    increment,
    decrement,
    handleInput,
    dispatchUser,
    dispatchArray,
  };
};
type UseCounterContextType = ReturnType<typeof useCounterContext>;

const initialCounterState: UseCounterContextType = {
  state: initState,
  increment: () => {},
  decrement: () => {},
  handleInput: (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e);
  },
  dispatchUser: () => {},
  dispatchArray: () => {},
};
export const CounterContext =
  createContext<UseCounterContextType>(initialCounterState);
type childrenType = {
  children?: ReactElement | undefined;
};
export const ContextProvider = ({
  children,
  ...initState
}: childrenType & stateType): ReactElement => (
  <CounterContext.Provider value={useCounterContext(initState)}>
    {children}
  </CounterContext.Provider>
);
type useCounterHookType = {
  count: number;
  increment: () => void;
  decrement: () => void;
};
export const useCounter = (): useCounterHookType => {
  const {
    state: { count },
    increment,
    decrement,
  } = useContext(CounterContext);
  return { count, increment, decrement };
};

type UseTextType = {
  text: string;
  handleInput: (e: ChangeEvent<HTMLInputElement>) => void;
};
export const useCounterText = (): UseTextType => {
  const {
    state: { text },
    handleInput,
  } = useContext(CounterContext);
  return { text, handleInput };
};
type dispacthHooksType = {
  array: (string | number | boolean)[];
  dispatchUser: () => void;
  dispatchArray: () => void;
  user: {
    name: string;
    age: number;
    language: string;
    status: string;
  };
};
export const useDispatches = (): dispacthHooksType => {
  const {
    state: { array, user },
    dispatchArray,
    dispatchUser,
  } = useContext(CounterContext);
  return { dispatchArray, array, dispatchUser, user };
};
