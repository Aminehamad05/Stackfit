import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 10 }, // ramp up to 10 users
    { duration: '60s', target: 25 }, // sustain 25 users
    { duration: '20s', target: 0 },  // ramp down
  ],
};

const BASE_URL = 'https://stackfit.com';

export default function () {
  http.get(`${BASE_URL}/api/health`);
  http.get(`${BASE_URL}/api/fields`);
  http.get(`${BASE_URL}/api/events`);
  http.get(`${BASE_URL}/api/clubs`);
  sleep(Math.random() * 1.5);
}