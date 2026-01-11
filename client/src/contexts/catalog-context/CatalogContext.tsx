import {
  createContext,
  useCallback,
  useState,
  type FC,
  type ReactNode,
} from "react";
import { DEFAULT_DATA } from "./constants";
import type { TStateType } from "./types";

const StateContext = createContext<TStateType>(DEFAULT_DATA);
const DispatchContext = createContext({
  toggleCatalog: () => {},
});

interface IProps {
  children: ReactNode;
}

const Provider: FC<IProps> = (props) => {
  const { children } = props;

  const [data, setData] = useState<TStateType>({ ...DEFAULT_DATA });

  const toggleCatalog = useCallback(() => {
    setData((prev) => ({ ...prev, isCatalogOpened: !prev.isCatalogOpened }));
  }, []);

  return (
    <StateContext.Provider value={data}>
      <DispatchContext.Provider value={{ toggleCatalog }}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
};

export { StateContext, DispatchContext, Provider };
