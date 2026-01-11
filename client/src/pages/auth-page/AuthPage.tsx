import { memo, useMemo } from "react";
import { StorageService } from "../../services";
import { LOCAL_STORAGE_KEYS_MAP } from "../../application/constants";
import { SContent, SLayout } from "./styles";
import { Button, Flex, Form, Input, Typography } from "antd";
import { Link, useLocation } from "react-router";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

const AuthPageImpl = () => {
  const isUserAuthorized = StorageService.getItem(
    LOCAL_STORAGE_KEYS_MAP.userId
  );

  const location = useLocation();

  const [form] = Form.useForm();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };

  const content = useMemo(() => {
    if (isUserAuthorized) {
      return (
        <Flex vertical={true} align="center" gap="middle">
          <Typography.Text>Вы уже авторизованы.</Typography.Text>
          <Link to="/">
            <Button>Вернуться к приложению</Button>
          </Link>
        </Flex>
      );
    } else {
      if (location.pathname.includes("auth")) {
        return (
          <Flex vertical={true} align="center" gap="large">
            <Typography.Title level={3}>Авторизация</Typography.Title>
            <Form name="login" style={{ maxWidth: 360 }} onFinish={onFinish}>
              <Form.Item
                name="username"
                rules={[{ required: true, message: "Введите логин" }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Логин" />
              </Form.Item>
              <Form.Item
                name="password"
                rules={[{ required: true, message: "Введите пароль" }]}
              >
                <Input
                  prefix={<LockOutlined />}
                  type="password"
                  placeholder="Пароль"
                />
              </Form.Item>
              {/* <Form.Item>
          <Flex justify="space-between" align="center">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Запомнить меня</Checkbox>
            </Form.Item>
            <a href="">Forgot password</a>
          </Flex>
        </Form.Item> */}
              <Form.Item>
                <Button block type="primary" htmlType="submit">
                  Войти
                </Button>
                или <Link to="/register">Зарегистрироваться</Link>
              </Form.Item>
            </Form>
          </Flex>
        );
      } else {
        // register
        return (
          <Flex vertical={true} align="center" gap="large">
            <Typography.Title level={3}>Регистрация</Typography.Title>
            <Form
              // wrapperCol={{ xs: { span: 24 }, sm: { span: 16 } }}
              // labelCol={{
              //   xs: { span: 32 },
              //   sm: { span: 10 },
              // }}
              layout="horizontal"
              form={form}
              name="register"
              onFinish={onFinish}
              style={{ maxWidth: 800, width: 460 }}
              scrollToFirstError
            >
              <Form.Item
                name="email"
                label="E-mail"
                rules={[
                  {
                    type: "email",
                    message: "Указан неверный формат e-mail",
                  },
                  {
                    required: true,
                    message: "Введите e-mail",
                  },
                ]}
              >
                <Input type="email" />
              </Form.Item>
              <Form.Item
                name="password"
                label="Пароль"
                rules={[
                  {
                    required: true,
                    message: "Введите пароль",
                  },
                ]}
                hasFeedback
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                name="confirm"
                label="Подтвердите пароль"
                dependencies={["password"]}
                hasFeedback
                rules={[
                  {
                    required: true,
                    message: "Подтвердите пароль",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error("Пароли не совпадают!"));
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                name="login"
                label="Логин"
                rules={[
                  {
                    required: true,
                    message: "Введите логин",
                  },
                ]}
              >
                <Input />
              </Form.Item>
              {/* <SFormItem> */}
                <Flex vertical={true} style={{width: '100%'}} gap="small" align="center">
                  <Button type="primary" htmlType="submit" style={{maxWidth: 'fit-content'}}>
                    Зарегистрироваться
                  </Button>
                  <Flex style={{gap: '0.2rem'}}>
                    <span>или </span>
                    <Link to="/auth">Войти в аккаунт</Link>
                  </Flex>
                </Flex>
              {/* </SFormItem> */}
            </Form>
          </Flex>
        );
      }
    }
  }, [form, isUserAuthorized, location.pathname]);

  return (
    <SLayout style={{ height: "100%" }}>
      <SLayout>
        <SContent>{content}</SContent>
      </SLayout>
    </SLayout>
  );
};

export const AuthPage = memo(AuthPageImpl);
