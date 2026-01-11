import { Layout } from "antd";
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

export const SSider = styled(Sider)``;
