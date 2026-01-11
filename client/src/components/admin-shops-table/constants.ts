import { business } from "../../types";
import type { TDataType } from "./types";

export const MOCKED_DATA: TDataType[] = [
  {
    id: "1",
    name: "Дром",
    createdAt: 1764525066000,
    url: "https://baza.drom.ru/sell_spare_parts/?condition%5B%5D=used#tab=dopolnitelno",
    status: business.ShopStatus.enabled,
  },
  {
    id: "2",
    name: "MotorLand",
    createdAt: 1764525066000,
    url: "https://motorlandby.ru/",
    status: business.ShopStatus.disabled,
  },
  {
    id: "3",
    name: "ЕвроАвто",
    createdAt: 1764525066000,
    url: "https://euroauto.ru/",
    status: business.ShopStatus.enabled,
  },
  {
    id: "4",
    name: "RRR",
    createdAt: 1764525066000,
    url: "https://rrr.lt/ru",
    status: business.ShopStatus.error,
  },
  {
    id: "5",
    name: "Авторазбор 24",
    createdAt: 1764525066000,
    url: "https://авторазбор24.рф/",
    status: business.ShopStatus.disabled,
  },
];
