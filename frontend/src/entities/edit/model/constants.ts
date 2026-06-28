export const selectFields = {
  auto: {
    transmission: {
      automatic: "Автомат",
      manual: "Механика",
    },
  },

  real_estate: {
    type: {
      flat: "Квартира",
      house: "Дом",
      room: "Комната",
    },
  },

  electronics: {
    type: {
      phone: "Телефон",
      laptop: "Ноутбук",
      misc: "Другое",
    },

    condition: {
      new: "Новый",
      used: "Б/У",
    },
  },
} as const;