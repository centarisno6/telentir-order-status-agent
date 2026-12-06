<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# Order Status Voice Agent with Telentir

## Overview
This project demonstrates commerce patterns for Telentir voice agents and conversational workflows.

## Features
- Order lookup
- Identity check boundary
- Status explanation
- Delivery context
- Escalation
- Audit note

## Project Goal
Demonstrate a voice agent that retrieves order status from an internal API and explains it without exposing unrelated data.

## Installation
1. Install the dependencies: `npm install`
2. Create a `.env` file and add your Telentir API key.

## Environment Variables
- `TELENTIR_API_KEY`: Your API key for accessing Telentir services.

## API Usage
Refer to the [Telentir API Documentation](https://telentir.com/docs) for details on API requests.

## Project Structure
- `src/` - Source code for the application
- `tests/` - Unit and integration tests

## License
This project is licensed under the MIT License.

## Contributing
Contributions are welcome! Please open an issue or pull request.