import { memo, useState } from "react";
import { SCard, SCardsContainer, SCardText, SContainer } from "./styles";
import { Typography } from "antd";
import { COMPANIES_MAP } from "./constants";

const CatalogImpl = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [companies, _] = useState(COMPANIES_MAP);

  return (
    <SContainer>
      <Typography.Title level={3}>Бренд</Typography.Title>
      <SCardsContainer>
        {Object.entries(companies).map(([key, name]) => {
          return (
            <SCard key={key}>
              <SCardText>{name}</SCardText>
            </SCard>
          );
        })}
      </SCardsContainer>
    </SContainer>
  );
};

export const Catalog = memo(CatalogImpl);
