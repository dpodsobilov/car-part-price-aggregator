import styled from "styled-components";
import { business } from "../../types";

export const SStatusBadgeWrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`

export const SStatusBadge = styled.div<{ $status: business.ShopStatus }>`
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background-color: ${({ $status }) => {
    let result = "";

    console.log({ $status });

    switch ($status) {
      case business.ShopStatus.enabled: {
        result = "green";
        break;
      }
      case business.ShopStatus.error: {
        result = "red";
        break;
      }
      case business.ShopStatus.disabled:
      default: {
        result = "grey";
        break;
      }
    }

    return result;
  }};
`;
