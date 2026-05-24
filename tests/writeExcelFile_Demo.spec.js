const ExcelJs = require("exceljs");
import { test, expect } from "@playwright/test";

async function writeExcel(
  sheetName,
  searchValue,
  replaceValue,
  price_column,
  filePath,
) {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(sheetName);
  const output = await readExcel(worksheet, searchValue);
  if (output.row === -1 || output.col === -1) {
    console.log(
      `Value ${searchValue} not found in sheet ${sheetName} of file ${filePath}`,
    );
    return;
  }
  const cell = worksheet.getCell(output.row, price_column);
  cell.value = replaceValue;
  await workbook.xlsx.writeFile(filePath);
  console.log(
    `Price for ${searchValue} in cell (${output.row}, ${price_column}) replaced with ${replaceValue} in sheet ${sheetName} of file ${filePath}`,
  );
}

async function readExcel(worksheet, searchValue) {
  let output = { row: -1, col: -1 };
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchValue) {
        output.row = rowNumber;
        output.col = colNumber;
      }
    });
  });
  return output;
}

//update Mango Price to 350.
//writeExcelTest("Mango",350, {rowChange:0, colChange:2},"/Users/rahulshetty/downloads/excelTest.xlsx");
test("Upload download excel validation", async ({ page }) => {
  const textSearch = "Kivi";
  const updateValue = "350";
  await page.goto(
    "https://rahulshettyacademy.com/upload-download-test/index.html",
  );
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download" }).click();
  const file = await downloadPromise;
  const filePath = "C:\\Learning\\Projects_docs\\PlayWright\\download.xlsx";
  // save file there
  await file.saveAs(filePath);
  writeExcel("Sheet1", textSearch, updateValue, 4, filePath);
  await page.locator("#fileinput").click();
  await page.locator("#fileinput").setInputFiles(filePath);
  const textlocator = await page.getByText(textSearch);
  const desiredRow = await page.getByRole("row").filter({ has: textlocator });
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(
    updateValue,
  );
});
