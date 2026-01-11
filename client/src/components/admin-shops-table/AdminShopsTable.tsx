import { memo, useState } from "react";
import { MOCKED_DATA } from "./constants";
import { Button, Flex, Table, type TableProps } from "antd";
import type { TDataType } from "./types";
import { formatUnixToDate } from "../../utils/date";
import { DeleteOutlined } from "@ant-design/icons";
import { business } from "../../types";
import { SStatusBadge, SStatusBadgeWrapper } from "./styles";

const AdminShopsTableImpl = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [tableData, _] = useState(MOCKED_DATA);

  const columns: TableProps<TDataType>["columns"] = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 50,
    },
    {
      title: "Название",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      showSorterTooltip: false,
    },
    {
      title: "Создано",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 100,
      render: (value) => formatUnixToDate(value),
      sorter: (a, b) => a.createdAt - b.createdAt,
      showSorterTooltip: false,
    },
    {
      title: "URL",
      dataIndex: "url",
      key: "url",
      width: 450,
      render: (value) => {
        return (
          <a href={value} target="_blank">
            {value}
          </a>
        );
      },
      sorter: (a, b) => a.url.localeCompare(b.url),
      showSorterTooltip: false,
    },
    {
      title: "Статус",
      dataIndex: "status",
      key: "status",
      width: 100,
      sorter: (a, b) => a.status.localeCompare(b.status),
      showSorterTooltip: false,
      render: (value: business.ShopStatus) => (
        <SStatusBadgeWrapper>
          <SStatusBadge title={value} $status={value} />
        </SStatusBadgeWrapper>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      width: 250,
      render: (item: TDataType) => {
        return (
          <Flex gap="middle" justify="space-between">
            <Button disabled={item.status === business.ShopStatus.error}>
              {item.status === business.ShopStatus.enabled
                ? "Выключить"
                : "Включить"}
            </Button>
            <Button icon={<DeleteOutlined />}>Удалить</Button>
          </Flex>
        );
      },
    },
  ];

  return (
    <Table<TDataType>
      columns={columns}
      dataSource={tableData}
      style={{ maxHeight: "100%" }}
    />
  );
};

export const AdminShopsTable = memo(AdminShopsTableImpl);
