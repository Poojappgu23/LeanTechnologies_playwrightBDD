Feature: Add to cart and checkout

    Scenario Outline: Verify Sucess Login User adds a product to cart and completes checkout
  Given A web browser is at the saucelabs login page
  When A user enters the username "<username>", the password "<password>", and clicks on the login button
  Then the url will contains the inventory subdirectory
  When the user adds to the cart
  And the user proceeds to checkout
  And the user fills the checkout form with "<firstName>", "<lastName>", "<postalCode>"
  Then the user should see the confirmation "<message>"

Examples:
  | username      | password      | firstName | lastName | postalCode | message                   |
  | standard_user | secret_sauce  | Pooja     | Pathange | 12345      | Thank you for your order! |
