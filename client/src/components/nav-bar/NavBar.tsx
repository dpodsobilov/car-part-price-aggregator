import { CloseOutlined, MenuOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Flex } from "antd";
import { memo, useContext } from "react";
import { CatalogContext } from "../../contexts";
import { SAccountButton, SSearch, SText } from "./styles";

const NavBarImpl = () => {
  const { isCatalogOpened } = useContext(CatalogContext.StateContext);
  const { toggleCatalog } = useContext(CatalogContext.DispatchContext);

  const onCatalogClick = () => {
    toggleCatalog();
  };

  return (
    <Flex gap="middle">
      <Button
        type="primary"
        icon={isCatalogOpened ? <CloseOutlined /> : <MenuOutlined />}
        title="Каталог"
        onClick={onCatalogClick}
      >
        <SText>Каталог</SText>
      </Button>
      <SSearch placeholder="Введите текст для поиска" allowClear={true} />
      <SAccountButton type="primary" icon={<UserOutlined />} />
    </Flex>
  );
};

export const NavBar = memo(NavBarImpl);
