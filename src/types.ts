export type OnThisDayPage = {
  title: string;
  titles?: {
    normalized?: string;
  };
  extract?: string;
  thumbnail?: {
    source?: string;
  };
};

export type OnThisDayEvent = {
  year?: string;
  text: string;
  pages?: OnThisDayPage[];
};

export type EventRecord = {
  id: string;
  year: string;
  text: string;
  page?: OnThisDayPage;
};
