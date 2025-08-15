const data = {
  authors: [
    { id: "1", name: "Author 1", booIds: ["101", "102"] },
    { id: "2", name: "Author 2", booIds: ["103"] },
  ],
  booKs: [
    { id: "101", name: "BooK 1", publishedYear: 2000, authorID: "1" },
    { id: "102", name: "BooK 2", publishedYear: 2010, authorID: "1" },
    { id: "103", name: "BooK 3", publishedYear: 2020, authorID: "2" },
  ],
};

export const resolvers = {
  BooK: {
    author: (parent, args, context, info) => {
      console.log(parent);
      return data.authors.find((datas) => datas.authorID === parent.booIds);
    },
  },
  Query: {
    authors: () => {
      return [{ id: 1, name: "ronal" }];
    },
    booKs: () => {
      return [{ id: 1, title: "iKegai", publishedYear: 2020 }];
    },
  },
};
