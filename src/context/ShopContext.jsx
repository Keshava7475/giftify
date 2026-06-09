import React , { useState}from "react";
import { createContext } from "react";
import { exclusiveOffers, gifts } from "../assets/assets"

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {

  const [search, setSearch] = useState('')

  const value = {
    gifts, search, setSearch, exclusiveOffers
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
