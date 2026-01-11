import { memo } from "react";
import { Outlet } from "react-router";
import {
  SAccountButton,
  SContent,
  SHeader,
  SLayout,
  SNav,
  SNavLink,
  SSider,
} from "./styles";
import { Flex } from "antd";
import { UserOutlined } from "@ant-design/icons";

const AdminLayoutImpl = () => {
  return (
    <SLayout style={{ height: "100%" }}>
      <SSider width="15%">
        <SNav>
          <SNavLink to="/admin" end={true}>
            Магазины
          </SNavLink>
          <SNavLink to="/admin/logs">Логи</SNavLink>
        </SNav>
      </SSider>
      <SLayout>
        <SHeader>
          <Flex gap="middle" justify="end">
            <SAccountButton type="primary" icon={<UserOutlined />} />
          </Flex>
        </SHeader>
        <SContent>
          <Outlet />
        </SContent>
      </SLayout>
    </SLayout>
  );
};

export const AdminLayout = memo(AdminLayoutImpl);
