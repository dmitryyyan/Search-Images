import axios from "axios";
axios.defaults.baseURL = 'https://api.unsplash.com/'
const apiKey = '-x8aJAeaHvhH7db1eMyEjU5OiGCwBbIeK8F_K2GFmhw'
export const getImages  = async (searchQuery, page) => {
   const res =  await axios.get('search/photos', {
        params: {
            query: searchQuery,
            per_page: 12, // кількість фото
            client_id: `${apiKey}`,
            page,
        },
    })
    return res.data
}