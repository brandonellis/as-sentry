---
trigger: always_on
---

To run tests in the Laravel project:
1. Navigate to the laradock directory: `cd /path/to/as-sentry-platform/laradock`
2. Execute tests using: `docker-compose exec workspace php artisan test`
3. For specific tests: `docker-compose exec workspace php artisan test --filter=test_name`
4. Logs can be read through docker-compose in the laradock folder.  Log file names are datebased.

Note: The workspace container has access to the 'postgres' hostname which resolves to the PostgreSQL container in the Docker network.