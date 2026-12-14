We swap PlacesApp project with Nico Räty and Juho Karvonen

**2 Things that are better in Nico's and Juho's Places App:**
1.	Grouping multiple markers into clusters is an great idea. It improves the user experience by making more comfortable map viewing at broader scalers as it prevents markers from overlapping. (Daniil)

2. Since I prefer dark themes, it was a huge plus for me that the dark theme—which appears to be the default—was well implemented. This applies not only to the interface and site elements, but also to the map itself, which has been rendered in a darker style. I would like to implement something similar in our own version of the app.

I would also like to highlight the rather conscientious approach taken toward security. (Dmytro)

**2 Things that are worse in Nico's and Juho's Places App:**
1.	There is no effective two-way interaction between the list and the map. Clicking a map marker focuses the corresponding list item, but user has no way to notice it, if the item happens to be off-screen at the moment. Conversely, selecting a list item doesn't provide indication of where that location is on the map. 

I also noticed one bug: if I click a map marker triggering a pop-up (name of a place), subsequent clicks on different list items cause the pop-up to rerender with each click, but it only rerenders the originally selected marker, regardless of which list item is clicked. I feel that indented behavior was to show the corresponding marker's pop-up, but currently this doesn't happen. (Daniil)

2. 	As in our own application, two separate buttons were used here for login and registration. Hwever, clicking either one opens an identical-looking window, featuring a single field for the username and another for the password. Since Niko and Juho implemented a robust password-validation system during registration—a positive point that was also noted during the peer review—the registration window would close automatically once the "OK" button was clicked in the subsequent information dialog. Because of this, I would sometimes instinctively click the "login" button instead of "registration," and without looking closely at the labels, it was occasionally difficult to tell whether I was in the registration window or the login window. (Dmytro)


