const { test: base } = require("@playwright/test");

exports.customTest = base.test.extend({
  TestDataforOrder: {
    username: "dhonisowndar@gmail.com",
    password: "Tcs@2020",
    productName: "ZARA COAT 3",
  },
});

// ES module
// import { test as base } from "@playwright/test";

// export const customTest = base.test.extend({
//   TestDataforOrder: {
//     username: "dhonisowndar@gmail.com",
//     password: "Tcs@2020",
//     productName: "ZARA COAT 3",
//   },
// });
