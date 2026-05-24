Feature: Ecommerce
  @Regression
  Scenario: Placing the order
    Given Login to the Ecommerce application with username "dhonisowndar@gmail.com" and password "Tcs@2020"
    When Add "ZARA COAT 3" to the cart
    Then Enter valid details for checkout and submit the order
    Then Verify the order is present in the order history page with order details

  @Smoke
  Scenario: Placing the order
    Given Login to the Ecommerce application with username "dhonisowndar@gmail.com" and password "Tcs@2021"
    When Add "ZARA COAT 3" to the cart
    Then Enter valid details for checkout and submit the order
    Then Verify the order is present in the order history page with order details