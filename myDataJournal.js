// file:///Users/gabe/cs81-module4b-mydataexplorer/myDataJournal.js

const weekData = [
    {day: "Monday", sleepHours: "7", screenTime: "6", mood: "Tired", caffineIntake: "2", focusLevel: "4"},
    {day: "Tuesday", sleepHours: "9", screenTime: "5", mood: "Relaxed", caffineIntake: "2", focusLevel: "5"},
    {day: "Wednesday", sleepHours: "7", screenTime: "4", mood: "Alert", caffineIntake: "1", focusLevel: "7"},
    {day: "Thursday", sleepHours: "8", screenTime: "4", mood: "Tired", caffineIntake: "0", focusLevel: "3"},
    {day: "Friday", sleepHours: "7", screenTime: "8", mood: "Bored", caffineIntake: "3", focusLevel: "6"},
    {day: "Saturday", sleepHours: "9", screenTime: "9", mood: "Relaxed", caffineIntake: "1", focusLevel: "8"},
    {day: "Sunday", sleepHours: "8", screenTime: "7", mood: "Relaxed", caffineIntake: "0", focusLevel: "5"},
]

// Saturday had the most screen time.
// Saturday is the best focus day.
// Caffine seems to have a slight improvement to my focus.

function findHighestScreenTime(dataArray) {
  return dataArray.reduce((highest, current) => {
    return current.screenTime > highest.screenTime ? current : highest;
  });
}
const peakScreenDay = findHighestScreenTime(weekData);

function averageSleep(dataArray) {
  const totalSleep = dataArray.reduce((sum, current) => sum + current.sleepHours, 0);
  return Number((totalSleep / dataArray.length).toFixed(1));
}
const weeklySleepAvg = averageSleep(weekData);

function mostFrequentMood(dataArray) {
  const moodCounts = {};
  let topMood = "";
  let maxCount = 0;
  for (const entry of dataArray) {
    const mood = entry.mood;
    moodCounts[mood] = (moodCounts[mood] || 0) + 1;
    if (moodCounts[mood] > maxCount) {
      maxCount = moodCounts[mood];
      topMood = mood;
    }
  }
  return topMood;
}
const commonMood = mostFrequentMood(weekData);

function correlateCaffeineToFocus(dataArray) {
  const caffeinatedDays = dataArray.filter(day => day.caffeineIntake > 0);
  const caffeineFreeDays = dataArray.filter(day => day.caffeineIntake === 0);
  const getAvgFocus = (days) => {
    if (days.length === 0) return 0;
    const totalFocus = days.reduce((sum, day) => sum + day.focusLevel, 0);
    return Number((totalFocus / days.length).toFixed(1));
  };
  return {
    avgFocusWithCaffeine: getAvgFocus(caffeinatedDays),
    avgFocusWithoutCaffeine: getAvgFocus(caffeineFreeDays)
  };
}
const caffeineImpact = correlateCaffeineToFocus(weekData);

console.log(`Highest screen time: ${peakScreenDay.day} (${peakScreenDay.screenTime} hours)`);
console.log(`Average nightly sleep: ${weeklySleepAvg} hours`);
console.log(`Most frequent mood: ${commonMood}`);
console.log("Caffeine Correlation:", caffeineImpact);
