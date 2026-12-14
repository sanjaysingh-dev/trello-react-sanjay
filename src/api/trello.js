import axios from "axios";

const trelloApi = axios.create({
  baseURL: "https://api.trello.com/1",
  params: {
    key: import.meta.env.VITE_TRELLO_API_KEY,
    token: import.meta.env.VITE_TRELLO_TOKEN,
  },
});

export default trelloApi;

/*
 * Imported the axios library
 * Created an instance so we don;t have to confighure axios everytime we request an api
 * baseUrl - all trello apis start with this
 * key and token are passes as params, this automatically attaches the key and token to evey api request we make through trello api
 * export this to be used elswhere
 */
