import React, {
  createContext,
  useReducer,
  type ReactNode,
  type Dispatch,
  useContext,
  useState,
} from "react";

interface CardItems {
  id: string;
  category: string;
  qty?: string;
  finalprice?: string;
  image: string;
  size?: string;
}
interface GlobalState {
  cart: CardItems[];
  favorite: CardItems[];
  orders: CardItems[];

}
const initalState: GlobalState = {
  cart: [],
  favorite: [],
  orders: [],
  
};

const CartStateContext = createContext<GlobalState | undefined>(undefined);
const CartDispatchContext = createContext<Dispatch<CardAction> | undefined>(
  undefined,
);
const SearchContext = createContext<any>(null);

type CardAction =
  | {
      type: "ADD";
      id: string;
      category: string;
      image: string;
      finalprice: string;
      qty: string;
      size: string;
    }
  | { type: "ADD_FAVORITE"; id: string; category: string; image: string }
  | { type: "UPDATE"; id: string; finalprice: string; qty: string }
  | { type: "REMOVE_FAVORITE"; id: string }
  | { type: "REMOVE"; id: string }
  |{type : "REMOVEORDER";id:string}
  | { type: "DROP_SINGLE_ITEM"; id: string }
  | { type: "ALLDROP" }
  |{type : "DIRECTORDER";id: string; category: string; image: string; finalprice: string; qty: string; size: string;}
  
const Reducer = (state: GlobalState, action: CardAction): GlobalState => {
  switch (action.type) {
    case "DIRECTORDER":
      return{
        ...state,
        orders :[
          ...state.orders,
          {
            id : action.id,
            category : action.category,
            image : action.image,
            finalprice : action.finalprice,
            qty : action.qty,
            size : action.size
          }
        ]
      } 

    case "ALLDROP":
      return {
        ...state,
        orders: [...state.orders, ...state.cart], //Move all cards items to myorder page
        cart: [], //clear the cart
      };
    case "DROP_SINGLE_ITEM":
      const itemMove = state.cart.find((item) => item.id === action.id);
      if (!itemMove) return state;
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.id),
        orders: [...state.orders, itemMove],
      };
    case "ADD": {
      return {
        ...state,
        cart: [
          ...state.cart,

          {
            id: action.id,
            category: action.category,
            image: action.image,
            finalprice: action.finalprice,
            qty: action.qty,
            size: action.size,
          },
        ],
      };
    }

    case "ADD_FAVORITE": {
      return {
        ...state,
        favorite: [
          ...state.favorite,

          {
            id: action.id,
            category: action.category,
            image: action.image,
          },
        ],
      };
    }
     case "REMOVEORDER":
      return {
        ...state,
        orders: state.orders.filter((item) => item.id !== action.id),
      };
    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorite: state.favorite.filter((item) => item.id !== action.id),
      };
    case "REMOVE":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.id),
      };

    default:
      return state;
  }
};
interface CardProviderProps {
  children: ReactNode;
}
export const CardProvider: React.FC<CardProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(Reducer, initalState);
  const [search, setSearch] = useState<string>("");
  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext value={dispatch}>
        <SearchContext.Provider value={{ search, setSearch}}>
          {children}
        </SearchContext.Provider>
      </CartDispatchContext>
    </CartStateContext.Provider>
  );
};
export const use_Dispatch = () => {
  const context = useContext(CartDispatchContext);
  if (context === undefined) {
    throw new Error("useDispatchCard must be  used within  a cardprovider");
  }
  return context;
};
export const use_State = () => {
  const context = useContext(CartStateContext);
  if (context === undefined) {
    throw new Error("useStateCard must be  used within  a cardprovider");
  }
  return context;
};
export const use_Context = () => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error("Not available");
  }
  return context;
};
