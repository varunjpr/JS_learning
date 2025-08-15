export const typeDefs = `#graphql
type Author{
    id:ID!
    name:String!
    booK:[BooK]

}
type BooK{
    id:ID!
    title:String!
    publishedYear:Int
    author:Author

}
type Query{
    authors:[Author]
    booKs:[BooK]
}

`;
//query - method to get data
//mutation - method to update data
