import type { AdoptionStatus, Requester } from "./adoption";

export type PetCategory = "Dog" | "Cat" | "Rabbit" | "Fish" | "Bird" | "Other";

// A document in the pets collection. Dates are ISO strings.
export type Pet = {
  _id: string;
  petName: string;
  petAge: string; // years, as typed in the form
  petCategory: PetCategory;
  petLocation: string;
  shortDescription: string;
  longDescription: string;
  photoURL: string; // the cover photo, used on cards
  photos?: string[]; // all of the pet's photos, up to 5, cover first; older listings have only photoURL
  ownerEmail: string;
  createdAt: string;
  adoption_status: AdoptionStatus;
  // Set while a request is open, cleared when it is rejected or cancelled.
  requesterDetails?: Requester;
  requested_at?: string;
  adopted_at?: string;
};

// What a pet card shows.
export type PetSummary = Pick<Pet, "_id" | "petName" | "petAge" | "petCategory" | "petLocation" | "photoURL">;
