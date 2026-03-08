# Random User Generator

This project focuses on mastering asynchronous JavaScript by building a Random User Generator that fetches real user data from a public API using async/await and the Fetch API. It demonstrates how to handle asynchronous data requests, parse JSON responses, manage loading and error states, and dynamically render user information into the DOM with a clean Tailwind CSS card interface.

## Features

- Async/Await Data Fetching
Uses modern async/await syntax to make asynchronous API requests in a readable and maintainable way.
- Fetch API Integration
Retrieves random user data from the public API:
https://randomuser.me/api
- Loading State Handling
Displays a loading indicator while waiting for the API response.
- Error Handling
Implements try...catch to gracefully handle failed network requests or server errors.
- Dynamic DOM Rendering
Displays user profile picture, full name, and country dynamically in the interface.
- Animated Card Appearance
Tailwind transitions animate the card when new user data is loaded.
- Request Debouncing
Prevents multiple simultaneous API calls by disabling the button during a fetch operation.
- Responsive Tailwind UI
Clean card-based layout with gradients, rounded edges, shadows, and smooth transitions.
- Dark Mode Support
Utilizes Tailwind’s dark: utilities for seamless light and dark theme switching.

## Tech Stack

- HTML5
- Tailwind CSS
- JavaScript (Vanilla JS)
- Fetch API
- Async/Await

## Purpose

This project reinforces key frontend engineering concepts:

- Handling asynchronous operations with async/await
- Making real API calls with the Fetch API
- Parsing and working with JSON responses
- Managing loading, success, and error UI states
- Dynamically updating the DOM with API data
- Structuring code to separate UI state management and data fetching
- Building clean UI components with Tailwind CSS

## How to use

Download the file and run `npm run dev` in the terminal or Tap on the live link associated with this folder