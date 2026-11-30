export type CampaignStatus = "active" | "paused" | "completed";

// One entry in a campaign's donators list, pushed with each donation.
export type Donator = {
  userEmail: string;
  amount: number;
  donatedAt: string;
  transactionId: string;
};

// A document in the campaigns collection. Dates are ISO strings.
export type Campaign = {
  _id: string;
  petName: string;
  shortDescription: string;
  longDescription: string;
  photoURL: string;
  organizerEmail: string;
  deadline: string;
  maxDonationAmount: number;
  donatedAmount: number;
  donators: Donator[];
  status: CampaignStatus; // becomes "completed" once donatedAmount reaches maxDonationAmount
  createdAt: string;
};

// A document in the donations collection.
export type Donation = {
  _id: string;
  userEmail: string;
  amount: number;
  campaignId: string;
  transactionId: string | null;
  donatedAt: string;
};

// A donor's total across all campaigns, from /top-contributors.
export type Contributor = { name: string; photoURL?: string; totalAmount: number };
