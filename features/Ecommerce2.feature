Feature: Ecommerce
  @Smoke
  Scenario Outline: Scenario Outline name: Placing the order
    Given Login to the Ecommerce application with username "<username>" and password "<password>"
    When Add "<product>" to the cart
    Then Enter valid details for checkout and submit the order
    Then Verify the order is present in the order history page with order details

    Examples:
        | username               | password     | product     |
        | dhonisowndar@gmail.com | Tcs@2020     | ZARA COAT 3 |
        | anotheruser@gmail.com  | Another@2020 | ZARA COAT 4 |