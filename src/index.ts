// ---- UNION TYPES ----
// A variable that can be more than one type
type ID = string | number;

function printId(id: ID): void {
  console.log(`ID is: ${id}`);
}

printId(1);
printId("abc123");


// ---- ENUMS ----
// Named constants — perfect for status fields
enum TripStatus {
  Draft = "DRAFT",
  Published = "PUBLISHED",
  Archived = "ARCHIVED"
}

interface Trip {
  id: number;
  title: string;
  status: TripStatus;
}

const trip: Trip = {
  id: 1,
  title: "Beirut to Byblos",
  status: TripStatus.Draft
};

console.log(trip);


// ---- GENERICS ----
// Write a function that works with any type
function getFirstItem<T>(arr: T[]): T {
  return arr[0];
}

console.log(getFirstItem([1, 2, 3]));
console.log(getFirstItem(["Jean", "PackRoute", "TypeScript"]));


// ---- TYPE NARROWING ----
// TypeScript figuring out the exact type inside a condition
function formatId(id: ID): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0);
}

console.log(formatId("abc"));
console.log(formatId(42));


// ---- OPTIONAL CHAINING & NULLISH COALESCING ----
interface User {
  name: string;
  address?: {
    city: string;
  };
}

const user1: User = { name: "Jean", address: { city: "Beirut" } };
const user2: User = { name: "Joe" };

// ?. means "only access this if it exists, otherwise return undefined"
// ?? means "if the left side is null/undefined, use the right side instead"
console.log(user1.address?.city ?? "No city provided");
console.log(user2.address?.city ?? "No city provided");