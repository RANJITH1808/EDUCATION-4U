// Get the input field and autocomplete container
var input = document.querySelector("input");
var container = document.querySelector(".autocomplete-items");

// Create an array of search suggestions
var suggestions = [
	"CSE",
	"EEE",
	"MECH",
	"ECE",
	"IT",
      "AERO"
];

// Function to filter suggestions based on user input
function filterSuggestions() {
	// Clear the container of previous suggestions
	container.innerHTML = "";

	// Get user input and convert to lowercase
	var inputVal = this.value.toLowerCase();

	// Filter suggestions that contain user input
	var matchingSuggestions = suggestions.filter(function(suggestion) {
		return suggestion.toLowerCase().startsWith(inputVal);
	});

	// Create a div element for each matching suggestion
	matchingSuggestions.forEach(function(suggestion) {
		var div = document.createElement("div");
		var link = document.createElement("a");
		link.href = "" + suggestion.toLowerCase() + ".html";
		link.innerText = suggestion;
		div.appendChild(link);
		container.appendChild(div);
	});

	// Display the container if there are suggestions
	container.style.display = matchingSuggestions.length ? "block" : "none";
}

// Event listener for input field to filter suggestions
input.addEventListener("input", filterSuggestions);

// Event listener to hide the container when user clicks outside of it
document.addEventListener("click", function(e) {
	if (e.target != input && e.target.parentNode != container) {
		container.style.display = "none";
	}
});
