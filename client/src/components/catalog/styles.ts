import { Flex } from "antd";
import styled from "styled-components";

export const SContainer = styled(Flex)`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 100%;
  background-color: #fff;
  padding: 2rem 9rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 100%;
  overflow-y: auto;
  z-index: 10;
`;

export const SCardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
`;

export const SCard = styled.button`
  background-color: #efefef;
  border-radius: 5px;
  padding: 0.75rem 1rem !important;
  text-align: center;
  transition: all 0.2s;
  border: none;

  &:hover {
    background-color: #ddd;
    cursor: pointer;
  }
`;

export const SCardText = styled.span`
  font-size: 1rem;
`;