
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
import { Label } from '@/Components/ui/label';

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@/Components/ui/input-group';

import {
    UserRound,
    Mail,
    LockKeyhole,
    ShieldCheck,
} from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <Card className="border-slate-200 shadow-sm">
                <CardHeader className="space-y-2">
                    <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
                        Create an account
                    </CardTitle>

                    <CardDescription>
                        Create your MikSys administrator account to get started.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={submit} className="space-y-5">
                        {/* Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Full name</Label>

                            <InputGroup>
                                <InputGroupAddon>
                                    <UserRound className="size-4" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    id="name"
                                    type="text"
                                    placeholder="Your full name"
                                    autoComplete="name"
                                    autoFocus
                                    required
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                />
                            </InputGroup>

                            {errors.name && (
                                <p className="text-sm text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email address</Label>

                            <InputGroup>
                                <InputGroupAddon>
                                    <Mail className="size-4" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    autoComplete="username"
                                    required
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
                            <Label htmlFor="password">Password</Label>

                            <InputGroup>
                                <InputGroupAddon>
                                    <LockKeyhole className="size-4" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    id="password"
                                    type="password"
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    required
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

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password_confirmation">
                                Confirm password
                            </Label>

                            <InputGroup>
                                <InputGroupAddon>
                                    <ShieldCheck className="size-4" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    id="password_confirmation"
                                    type="password"
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    required
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            'password_confirmation',
                                            e.target.value
                                        )
                                    }
                                />
                            </InputGroup>

                            {errors.password_confirmation && (
                                <p className="text-sm text-destructive">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 cursor-pointer"
                        >
                            {processing ? 'Creating account...' : 'Create account'}
                        </Button>
                    </form>

                    <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
                        Sudah punya akun?{" "}
                        <Link
                            href={route('login')}
                            className="font-semibold text-emerald-600 transition hover:text-emerald-700"
                        >
                            Masuk
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
