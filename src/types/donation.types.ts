export type Donation = {
  id: string;
  name: string;
  amount?: number; // optional
  showMessage: boolean;
  createdAt: string; // ISO
};

export type LastAnnouncement = {
  donationId: string;
  text: string; // "Gracias, X" o "Gracias, X — $Y"
  createdAt: string;
};
