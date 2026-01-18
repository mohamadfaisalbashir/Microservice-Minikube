import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '30s', target: 10 }, // ramp-up to 10 users
    { duration: '1m', target: 10 },  // stay at 10 users
    { duration: '30s', target: 0 },  // ramp-down to 0 users
  ],
};

// GANTI URL INI DENGAN URL APLIKASI ANDA
const BASE_URL = __ENV.BASE_URL || 'http://auth-app.local/'; // atau URL dari minikube service

export default function () {
  // Test homepage/frontend
  const res = http.get(`${BASE_URL}/`);
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}