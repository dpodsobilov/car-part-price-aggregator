import { Button } from "antd";
import styled from "styled-components";

export const SContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const SImageWrapper = styled.div`
  max-width: 100%;

  & > img {
    width: 100%;
  }
`;

export const SCardContainer = styled.div`
  background-color: #fff;
  border-radius: 4px;
  padding: 0.5rem;
`

export const SPrice = styled.span`
  font-size: 1.5rem;
  font-weight: 600;
`;

export const SBadge = styled.div`
  border-radius: 4px;
  padding: 0.25rem;
  background-color: #1677ff;
  text-transform: uppercase;
  font-weight: 600;
  color: #fff;
`

export const SShopContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  font-size: 1rem;

  & span {
    font-size: inherit;
  }
`;

export const SAboutContainer = styled.div`
  font-size: 1.25rem;

  & > span {
    font-size: inherit;
  }
`;

export const SParamsContainer = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 1rem;

  & > span {
    font-size: inherit;
  }
`;

export const SPriceTitleContainer = styled.div`
  font-size: 1.25rem;

  & > span {
    font-size: inherit;
  }
`;

export const SButton = styled(Button)`
  align-items: center;
  font-size: 1rem;
`;