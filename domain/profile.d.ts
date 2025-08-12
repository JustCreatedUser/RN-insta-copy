export interface Interface {
  _id: string;
  visibleToOthers: boolean;
  nickname: string;
  firstName: string;
  lastName: string;
  picture: string; // URL
  biography: string;
  readers: string[]; //IDs
  follows: string[]; //IDs
  posts: string[]; //IDs
}
