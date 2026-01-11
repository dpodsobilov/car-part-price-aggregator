import { Button } from "antd";
import styled from "styled-components";
import { Input } from "antd";

const { Search } = Input;

export const SText = styled.span`
  font-size: 1rem;
`;

export const SSearch = styled(Search)`
  font-size: 1rem;

  & > span > span > button > span,
  & > button {
    font-size: 1rem;
  }
`;

export const SAccountButton = styled(Button)`
  font-size: 1rem;
`;
