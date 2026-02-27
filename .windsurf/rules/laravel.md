---
trigger: always_on
description: This rule explains Laravel conventions and best practices for backend development.
globs: **/*.php
---

# Laravel rules

- Use `php artisan make:{option}` to create models, migrations, controllers, etc.
- `app\Console\Kernel.php` does not exist in Laravel 11+. If the file is not present, use the the [app.php](mdc:bootstrap/app.php) file for related configurations.
- use descriptive variable naming
- In Laravel 11+ commands created in `app\Console\Commands\` are automatically registered and available to use.
- Add environment variables to config files and avoid using env variables directly in the code. For example `config('app.name')` instead of `env('APP_NAME')`.
- Avoid N+1 queries by using eager loading or batch loading. Examples:

```php
$users = User::with('posts')->get();
$posts = Post::whereIn('user_id', $users->pluck('id'))->get();
```

- Prefer soft deletes for models using the `SoftDeletes` trait:

```php
class User extends Model
{
    use SoftDeletes;
}
```

1. The back-end folder structure is located in the as-sentry-platform directory
2. We use laradock and this folder is located at as-sentry-platform/laradock folder. 
3. All commands that utilize php artisan must be called with docker-compose and executed from within the laradock folder.
4. Always use DRY coding principles.
5. When adding new packages (npm/yarn for frontend, composer for backend), always use the latest stable version. Do not use pre-release or beta versions unless specifically required for a feature.