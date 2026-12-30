
export function isLeap(year: number) {

  const leap = year % 4 || year % 100 && year % 400;

  if (leap) {
    return true;
  }

  return year;
}

isLeap(2000);
