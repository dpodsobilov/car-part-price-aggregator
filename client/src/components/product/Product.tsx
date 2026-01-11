import { memo, type FC } from "react";
import type { IProps } from "./types";
import {
  SBadge,
  SContainer,
  SImageWrapper,
  SPrice,
  SCardContainer,
  SShopContainer,
  SButton,
  SPriceTitleContainer,
  SAboutContainer,
  SParamsContainer,
} from "./styles";
import { Col, Divider, Flex, Row, Typography } from "antd";
import { ExportOutlined, ShopOutlined } from "@ant-design/icons";

const ProductImpl: FC<IProps> = (props) => {
  const { product } = props;

  return (
    <SContainer>
      <Flex vertical={true}>
        <Flex vertical={true}>
          <Typography.Title level={2}>
            {product.name} {product.brand} {product.model}
          </Typography.Title>
          <Typography.Title style={{ margin: 0 }} level={3}>
            3100 &#8381; — 5100 &#8381;
          </Typography.Title>
        </Flex>
        <Divider />
        <Row style={{ width: "100%" }} gutter="2rem">
          <Col span={8}>
            <SImageWrapper>
              <img src="/lens.jpg" />
            </SImageWrapper>
          </Col>
          <Col span={8}>
            <Flex vertical={true} gap="middle">
              <SAboutContainer>
                <Typography.Text strong={true}>О товаре</Typography.Text>
              </SAboutContainer>
              <SParamsContainer>
                <Typography.Text>Производитель: O.E.M.</Typography.Text>
                <Typography.Text>Тип: Оптика</Typography.Text>
                <Typography.Text>Марка авто: Renault</Typography.Text>
                <Typography.Text>Модель авто: Kaptur</Typography.Text>
              </SParamsContainer>
            </Flex>
          </Col>
          <Col span={8}>
            <Flex vertical={true} gap="middle">
              <SPriceTitleContainer>
                <Typography.Text strong={true}>Цены</Typography.Text>
              </SPriceTitleContainer>
              <SCardContainer>
                <Flex vertical={true} gap="middle">
                  <Flex align="center" gap="middle">
                    <SPrice>3100 &#8381;</SPrice>
                    <SBadge>Самый дешевый</SBadge>
                  </Flex>
                  <SShopContainer>
                    <ShopOutlined size={20} />
                    <Typography.Text>Дром</Typography.Text>
                  </SShopContainer>
                  <SButton type="primary">
                    В магазин <ExportOutlined />
                  </SButton>
                </Flex>
              </SCardContainer>
              <SCardContainer>
                <Flex vertical={true} gap="middle">
                  <Flex align="center" gap="middle">
                    <SPrice>4700 &#8381;</SPrice>
                  </Flex>
                  <SShopContainer>
                    <ShopOutlined size={20} />
                    <Typography.Text>MotorLand</Typography.Text>
                  </SShopContainer>
                  <SButton type="default">
                    В магазин <ExportOutlined />
                  </SButton>
                </Flex>
              </SCardContainer>
              <SCardContainer>
                <Flex vertical={true} gap="middle">
                  <Flex align="center" gap="middle">
                    <SPrice>5100 &#8381;</SPrice>
                  </Flex>
                  <SShopContainer>
                    <ShopOutlined size={20} />
                    <Typography.Text>ЕвроАвто</Typography.Text>
                  </SShopContainer>
                  <SButton type="default">
                    В магазин <ExportOutlined />
                  </SButton>
                </Flex>
              </SCardContainer>
            </Flex>
          </Col>
        </Row>
      </Flex>
    </SContainer>
  );
};

export const Product = memo(ProductImpl);
