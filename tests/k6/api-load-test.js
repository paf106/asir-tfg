import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 20 },
    { duration: '3m', target: 80 },
    { duration: '2m', target: 120 },
    { duration: '2m', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1000'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'https://api.pabloavila.dev';

export default function () {
  const response = http.get(`${BASE_URL}/`);

  check(response, {
    'status is 2xx or 3xx': (res) => res.status >= 200 && res.status < 400,
  });

  sleep(1);
}
