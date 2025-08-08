# URL Existence Checker

A simple browser application to validate URL format and mock-check whether a URL “exists” (and if it points to a file or a folder), with real-time validation and request throttling.

## Features

- **Real-time format validation:**  
  Checks if the entered text is a well-formed URL (using the `URL` constructor).

- **Mocked existence check:**  
  Simulates an asynchronous server call (300 ms delay) and randomly returns:
  - ✅ Exists (file)  
  - ✅ Exists (folder)  
  - ❌ Does not exist

- **Throttling:**  
  The existence check fires at most once every 500 ms to prevent excessive calls while typing.

## Getting Started

1. **Clone the repository**  
   ```bash
   git clone https://github.com/Ketan5757/url-existence-checker.git