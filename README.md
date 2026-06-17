<h3 align="center">BCA QA Challenge</h3>

  <p align="center">
    This project was a take home challenge sent to me by Constellation Automotive Group. It consisted in creating an automation framework for both API and UI testing. For the API tests the app used was <a href="https://reqres.in/">Reqres</a>, and for the UI it was a demo HR app called <a href="https://opensource-demo.orangehrmlive.com/">OrangeHRM</a>.


<!-- ABOUT THE PROJECT -->
## About The Project

This API and UI automation framework was built with Typescript as the language, Playwright as the automation framework, Ajv to validate the API Json schemas and using Github as the version control and CI/CD platform.



<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

Before setting up the project locally make sure you have npm installed.
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/shoemaker76/BCA-QA-challenge.git
   ```
3. Install npm packages
   ```sh
   npm install
   ```
4. Create a .env file by copying the contents of .env.example
   ```sh
   cp .env.example .env
   ```
5. Uncomment and fill in the variables with the correct values, and that's it!

## Usage

To execute the automated tests you can do so by running the following command:
  ```sh
    npx playwright test
  ```

If you want to execute only the API tests you can do so by doing:
  ```sh
    npx playwright test --project=api
  ```

In case you want to run only the UI automated tests, run:
  ```sh
    npx playwright test --project=chromium
  ```
The UI tests support multiple browsers, so if you want to run the tests on Firefox or safari you can replace "chromium" with either "safari" or "firefox".

## Considerations
### API automation
In order to automate the API endpoints there were a few assumptions made for a few of them. As Reqres would accept any field put on the request body and return it to the user, my assumption to design the framework was to design it as if it was for a service already in use. This means that to keep the tests independent I built the preconditions and cleanup for each endpoint, even though it would not be needed for the app in question.

### UI automation
There's a known issue with using OrangeHRM demo as the target of this framework. There is a shared admin user in the app. This means someone trying out something can break the runs of our test cases as they might change the test data. With all that said, the framework should be fully operational and the tests should be ok.

## Author

Bruno Vicente
Project Link: [https://github.com/shoemaker76/BCA-QA-challenge](https://github.com/shoemaker76/BCA-QA-challenge)
