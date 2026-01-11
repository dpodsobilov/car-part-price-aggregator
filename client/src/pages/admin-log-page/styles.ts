import styled from "styled-components";

export const SContainer = styled.div`
  padding: 1rem;
  max-height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const SLogsPanel = styled.div`
  background-color: lightgray;
  overflow-y: auto;
  height: 100%;
  border-radius: 2px;
  padding: 0.5rem;
`;

export const SActionsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  justify-content: space-between;
`;
