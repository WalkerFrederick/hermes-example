// Both functions throw RangeError for an empty array.
function pickActivity(activities) {
  if (activities.length === 0) {
    throw new RangeError('At least one activity is required');
  }
  const index = Math.floor(Math.random() * activities.length);
  return activities[index];
}

// Ratings must be finite numbers or nonempty numeric strings.
function averageRating(ratings) {
  if (ratings.length === 0) {
    throw new RangeError('At least one rating is required');
  }
  let total = 0;
  for (const rating of ratings) {
    const value = typeof rating === 'string' && rating.trim() !== ''
      ? Number(rating)
      : rating;
    if (!Number.isFinite(value)) {
      throw new TypeError('Ratings must be finite numbers or numeric strings');
    }
    total += value;
  }
  return total / ratings.length;
}

if (require.main === module) {
  const activities = ['Walk Beans', 'Read a book', 'Make a snack'];
  console.log(`Today's activity: ${pickActivity(activities)}`);
  console.log(`Average rating: ${averageRating(['4', '5', '3'])}`);
}

module.exports = { pickActivity, averageRating };
