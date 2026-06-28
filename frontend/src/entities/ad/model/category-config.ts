export const categoryConfig = {
  auto: {
    label: "Авто",
    titlePlaceholder: "Lexus 200",
    fields: {
      brand: {
        label: "Бренд",
        type: "input",
      },
      model: {
        label: "Модель",
        type: "input",
      },
      yearOfManufacture: {
        label: "Год выпуска",
        type: "number",
      },
      transmission: {
        label: "Коробка передач",
        type: "select",
        options: {
          automatic: "Автомат",
          manual: "Механика",
        },
      },
      mileage: {
        label: "Пробег",
        type: "number",
      },
      enginePower: {
        label: "Мощность двигателя",
        type: "number",
      },
    },
  },

  real_estate: {
    label: "Недвижимость",
    titlePlaceholder: "2-к. квартира, 88,6 м², 15/16 эт.",
    fields: {
      type: {
        label: "Тип",
        type: "select",
        options: {
          flat: "Квартира",
          house: "Дом",
          room: "Комната",
        },
      },

      address: {
        label: "Адрес",
        type: "input",
      },

      area: {
        label: "Площадь",
        type: "number",
      },

      floor: {
        label: "Этаж",
        type: "number",
      },
    },
  },

  electronics: {
    label: "Электроника",
    titlePlaceholder: "MacBook Pro 16",
    fields: {
      type: {
        label: "Тип",
        type: "select",
        options: {
          phone: "Телефон",
          laptop: "Ноутбук",
          misc: "Другое",
        },
      },

      brand: {
        label: "Бренд",
        type: "input",
      },

      model: {
        label: "Модель",
        type: "input",
      },

      condition: {
        label: "Состояние",
        type: "select",
        options: {
          new: "Новый",
          used: "Б/У",
        },
      },

      color: {
        label: "Цвет",
        type: "input",
      },
    },
  },
} as const;