import { Button, Layout } from "antd";
import { NavLink } from "react-router";
import { styled } from "styled-components";

const { Content, Header, Sider } = Layout;

export const SLayout = styled(Layout)``;

export const SContent = styled(Content)`
  position: relative;
`;

export const SHeader = styled(Header)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1rem;
`;

export const SSider = styled(Sider)`
  background-color: #2C4158;
`;

export const SNav = styled.nav`
  display: flex;
  flex-direction: column;
`;

export const SNavLink = styled(NavLink)`
  padding: 0.75rem 1rem;
  color: #fff;
  transition: background 0.2s;

  &.active {
    color: #7198c1;
  }

  &:hover {
    background-color: #37526e;
    color: #7aa5d2;
  }
`;

export const SAccountButton = styled(Button)`
  font-size: 1rem;
`;
