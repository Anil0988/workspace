import axios from 'axios';

const API_URL = 'https://8080-eeffcfcabfdb330203512bccfaccecftwo.premiumproject.examly.io/portfolio';

export const getPortfolio = () => axios.get(API_URL);
export const savePortfolio = (portfolio) => axios.post(API_URL, portfolio);
