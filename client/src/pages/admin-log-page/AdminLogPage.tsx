import { memo, useState } from "react";
// import { useParams } from 'react-router';
import { SActionsContainer, SContainer, SLogsPanel } from "./styles";
import { MOCKED_LOGS } from "./constants";
import { Button, DatePicker, Flex, Select } from "antd";

const AdminLogPageImpl = () => {
  // const params = useParams();

  // const { id } = params;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [logs, _] = useState(MOCKED_LOGS);

  return (
    <SContainer>
      <SActionsContainer>
        <Flex gap="small">
        <Select
          placeholder="Выберите сервис"
          onChange={() => {}}
          allowClear
          options={[
            { value: "drom", label: "Дром" },
            { value: "lucy", label: "MotorLand" },
            { value: "euroauto", label: "ЕвроАвто" },
            { value: "rrr", label: "RRR" },
            { value: "autorazbor24", label: "Авторазбор 24" },
          ]}
        />
        <DatePicker.RangePicker />
        </Flex>
        <Button>Экспортировать</Button>
      </SActionsContainer>
      {/* <Typography.Title level={2}>Дром</Typography.Title> */}
      <SLogsPanel>
        <pre>{logs}</pre>
      </SLogsPanel>
    </SContainer>
  );
};

export const AdminLogPage = memo(AdminLogPageImpl);
