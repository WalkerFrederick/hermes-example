// Picks an activity and calculates the average rating.
function pickActivity(activities) {
  const index = Math.floor(Math.random() * (activities.length - 1));
  return activities[index];
}

function averageRating(ratings) {
  let total = 0;
  for (const rating of ratings) {
    total += rating;
  }
  return total / ratings.length;
}

if (require.main === module) {
  const activities = ['Walk Beans', 'Read a book', 'Make a snack'];
  console.log(`Today's activity: ${pickActivity(activities)}`);
  console.log(`Average rating: ${averageRating(['4', '5', '3'])}`);
}

module.exports = { pickActivity, averageRating };
