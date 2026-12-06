# A5
## Authors
Names: [Christine Nguyen , Timothy Le]

Emails: [chrisln4@uci.edu, leth4@uci.edu]

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Angular with TypeScript

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

You must have Node.js and npm installed.
Go to repository root and run
```
cd studyspots
npm ci
npm start
```
it should open http://localhost:4200 in a browser.

3. How long, in hours, did it take you to complete this assignment?
We spent around 6-8 hours to complete this assignment.

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
We used the following:
https://angular.dev/guide/routing/navigate-to-routes
https://capacitorjs.com/docs/v7/apis/preferences
ChatGPT for ideas & breakdown the assignment into equal parts to split up work: "List 10 applications to build to learn Angular" ; "Please split the assignment into various steps so my partner and I can evenly split up the work"

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
We only consulted each other about progress and details of the project.

## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?
10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
We used playfair display for headers from google font, off-white background, and muted blue navigation bar. We defaulted to Arial for the body text. The spot cards have thin borders and nicely rounded corners, the active page is underlined in the navigation bar, and the form uses a single column layout that fits on mobile devices.

### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
The header appears on all three pages
Browse uses the same spot-card component for each saved location which displays name, location, noise level, Wi-Fi, and outlet availability

9. pages.
Browse shows saved study spots and lets users delete them.
Add Spot collects details of a new location
Settings lets users turn dark mode and large texts on or off

10. interactive feature(s).
Users can add a new study spot, select noise level, check wifi or outlets. App will show a message after saving a new spot and askes for confirmation before deleting a spot. Setting toggles apply across all three pages.

### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
We used Capacitor Preferences to save study spots and display settings in the browser, specifically with 
JSON.stringify to save as a JSON string and JSON.parse when loading. When user adds/deletes a spot, the app saves the updated list so it's there for the next time they open the app in the same browser or refresh. Dark mode and lagre text are also remembered between visits.

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
We prioritized accessibility because users may check the app on a phone while deciding where to study. Large texts increase base font size by 25% and dark mode gives users another color scheme to save battery on mobile devices. Both choices are saved and screenreaders will also detect the role="alert" to read error messages outloud. also, each form input has a matching label for screenreaders, and the navigation marks the current page with 'aria-current' so users with screenreaders know where they are on the app

