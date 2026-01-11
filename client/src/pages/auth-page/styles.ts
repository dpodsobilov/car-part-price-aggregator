import { Form, Layout } from "antd";
import { styled } from "styled-components";

const { Content } = Layout;

export const SLayout = styled(Layout)``;

export const SContent = styled(Content)`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const SFormItem = styled(Form.Item)`
`;