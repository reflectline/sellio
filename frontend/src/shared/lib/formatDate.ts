import { format } from "date-fns";
import { ru } from "date-fns/locale";

export const formatDate = (value: string) => {
  return format(new Date(value), "d MMMM HH:mm", {
    locale: ru,
  });
};