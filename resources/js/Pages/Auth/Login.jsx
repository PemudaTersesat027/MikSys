import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/Components/ui/card';

import { Button } from '@/Components/ui/button';
import { Checkbox } from '@/Components/ui/checkbox';
import { Label } from '@/Components/ui/label';

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@/Components/ui/input-group';

import {
    Mail,
    LockKeyhole,
} from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />

            <Card className="border-slate-200 shadow-sm">
                <CardHeader className="space-y-2">
                    <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
                        Welcome back
                    </CardTitle>

                    <CardDescription>
                        Sign in to your MikSys account to continue.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    {status && (
                        <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-5">
                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">
                                Email address
                            </Label>

                            <InputGroup>
                                <InputGroupAddon>
                                    <Mail className="size-4" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    autoComplete="username"
                                    autoFocus
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                />
                            </InputGroup>

                            {errors.email && (
                                <p className="text-sm text-destructive">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">
                                    Password
                                </Label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-xs font-medium text-emerald-600 hover:text-emerald-700"
                                    >
                                        Forgot password?
                                    </Link>
                                )}
                            </div>

                            <InputGroup>
                                <InputGroupAddon>
                                    <LockKeyhole className="size-4" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                />
                            </InputGroup>

                            {errors.password && (
                                <p className="text-sm text-destructive">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="remember"
                                checked={data.remember}
                                onCheckedChange={(checked) =>
                                    setData('remember', checked === true)
                                }
                            />

                            <Label
                                htmlFor="remember"
                                className="cursor-pointer text-sm font-normal text-slate-600"
                            >
                                Remember me
                            </Label>
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-emerald-600 hover:bg-emerald-700"
                        >
                            {processing ? 'Signing in...' : 'Sign in'}
                        </Button>
                    </form>

                    <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
                        Belum punya akun?{" "}
                        <Link
                            href={route('register')}
                            className="font-semibold text-emerald-600 transition hover:text-emerald-700"
                        >
                            Daftar sekarang
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
