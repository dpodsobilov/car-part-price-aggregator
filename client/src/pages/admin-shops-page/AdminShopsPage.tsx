import { memo } from "react";
import { SContainer } from "./styles";
import { AdminShopsTable } from "../../components";

const AdminShopsPageImpl = () => {
  return (
    <SContainer>
      <AdminShopsTable />
    </SContainer>
  );
};

export const AdminShopsPage = memo(AdminShopsPageImpl);
