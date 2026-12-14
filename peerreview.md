We swap PlacesApp project with Nico Räty and Juho Karvonen

**2 Things that are better in Nico's and Juho's Places App:**
1.	Grouping multiple markers into clusters is an great idea. It improves the user experience by making more comfortable map viewing at broader scalers as it prevents markers from overlapping. (Daniil)

2. 

**2 Things that are worse in Nico's and Juho's Places App:**
1.	There is no effective two-way interaction between the list and the map. Clicking a map marker focuses the corresponding list item, but user has no way to notice it, if the item happens to be off-screen at the moment. Conversely, selecting a list item doesn't provide indication of where that location is on the map. 

I also noticed one bug: if I click a map marker triggering a pop-up (name of a place), subsequent clicks on different list items cause the pop-up to rerender with each click, but it only rerenders the originally selected marker, regardless of which list item is clicked. I feel that indented behavior was to show the corresponding marker's pop-up, but currently this doesn't happen. (Daniil)

2. 	
