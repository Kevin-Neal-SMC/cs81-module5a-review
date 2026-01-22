const hobbyLog = [
    { day: "Monday", hobby: "drawing", minutes: 30, mood: "focused" },
    { day: "Tuesday", hobby: "reading", minutes: 20, mood: "relaxed" },
    { day: "Wednesday", hobby: "gaming", minutes: 45, mood: "excited" },
    { day: "Thursday", hobby: "drawing", minutes: 25, mood: "creative" },
    { day: "Friday", hobby: "reading", minutes: 35, mood: "calm" }
];
// Calculate total minutes spent on all hobbies
function totalTime(log) {
    return log.reduce((sum, session) => sum + session.minutes, 0); // .reduce() will combine the total minutes
}
// Return a list of different hobbies
function uniqueHobbies(log) {
    const names = log.map(entry => entry.hobby); // .map() will take the hobby names
    return [...new Set(names)]; // new Set() will remove duplicate hobby names
}
// Return sessions that exceed a given amount of minutes
function longSessions(log, minMinutes) {
    return log.filter(entry => entry.minutes > minMinutes); // .filter() will keep only entries that match the condition
}
// Count how many sessions had a specific mood
// I think that the countMood function can be renamed to countSessionsByMood for clarity.
function countMood(log, moodType) {
    return log.filter(entry => entry.mood === moodType).length; // Filter by mood and return number of matches
}
// Higher order functions are being returned as the output of a function
console.log("Total time spent:", totalTime(hobbyLog), "minutes");
console.log("Unique hobbies:", uniqueHobbies(hobbyLog));
console.log("Sessions longer than 30 min:", longSessions(hobbyLog, 30));
console.log("Number of relaxed sessions:", countMood(hobbyLog, "relaxed"));
console.log('Sessions longer than 20 min:', longSessions(hobbyLog, 20));
