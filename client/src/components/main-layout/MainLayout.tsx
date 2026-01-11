import { memo, useContext } from "react";
import { Outlet } from "react-router";
import { SContent, SHeader, SLayout } from "./styles";
import { NavBar } from "../nav-bar";
import { Catalog } from "../catalog";
import { CatalogContext } from "../../contexts";

const MainLayoutImpl = () => {
  const { isCatalogOpened } = useContext(CatalogContext.StateContext);

  return (
      <SLayout style={{ height: "100%" }}>
        {/* <SSider width="15%"></SSider> */}
        <SLayout>
          <SHeader>
            <NavBar />
          </SHeader>
          <SContent>
            {isCatalogOpened ? <Catalog /> : null}
            <Outlet />
          </SContent>
        </SLayout>
      </SLayout>
  );
};

export const MainLayout = memo(MainLayoutImpl);
