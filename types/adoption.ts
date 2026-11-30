// An adoption request has no collection of its own: it lives on the pet document,
// as its status, the requester and the request date.
export type AdoptionStatus = "not_adopted" | "requested" | "adopted";

export type Requester = {
  name: string;
  email: string;
  contactNumber: string;
  address: string;
};
