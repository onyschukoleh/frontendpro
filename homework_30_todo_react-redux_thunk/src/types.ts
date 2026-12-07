export type Person = {
  name: string;
  gender: string;
  height: string;
  birth_year: string;
};

export type PeopleState = {
  people: Person[];
  loading: boolean;
  error: string | null;
};
