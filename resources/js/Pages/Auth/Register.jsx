import { useForm, Head, Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        terms: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register Client Account - Marete & Co Realty" />

            <div className="min-h-screen flex">
                {/* Left Panel */}
                <div
                    className="hidden lg:flex lg:w-1/2 relative flex-col justify-center items-center text-white p-12"
                    style={{
                        backgroundImage:
                            'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-slate-950 opacity-85"></div>

                    {/* Content */}
                    <div className="relative z-10 max-w-md text-center">
                        {/* Logo */}
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
                                <ApplicationLogo className="w-12 h-12 text-maroon-500" />
                            </div>
                        </div>

                        <h1 className="font-serif text-3xl font-black mb-3 tracking-wider text-white uppercase">
                            Join Marete &amp; Co <span className="text-maroon-500 font-sans font-light text-lg lowercase tracking-normal">realty</span>
                        </h1>
                        <p className="text-slate-300 text-lg mb-8 font-light">
                            Create a private client account to browse exclusive off-market listings, track yields, and request viewings.
                        </p>

                        <ul className="text-left space-y-4">
                            {[
                                '🔑 Save your favorite properties & locations',
                                '📬 Get notified instantly on off-market listings',
                                '📆 Book private villa tours & consults online',
                                '💬 Direct portal communication with your advisor',
                                '📂 Access developer brochures, plans & yields',
                            ].map((benefit, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-200 text-base">
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Panel */}
                <div className="w-full lg:w-1/2 flex items-center justify-center bg-white px-6 py-12">
                    <div className="w-full max-w-md">
                        {/* Mobile Logo */}
                        <div className="flex lg:hidden flex-col items-center mb-8">
                            <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center shadow-sm mb-3">
                                <ApplicationLogo className="w-10 h-10 text-maroon-500" />
                            </div>
                            <span className="text-xl font-serif font-black tracking-wider text-slate-900 uppercase">
                                Marete &amp; Co <span className="text-maroon-500 font-sans font-light text-sm lowercase tracking-normal">realty</span>
                            </span>
                        </div>

                        <h2 className="text-3xl font-serif font-black text-slate-950 mb-2">Create Account</h2>
                        <p className="text-slate-500 mb-8 font-light">Join the private client portal of Marete &amp; Co Realty</p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Full Name */}
                            <div>
                                <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 mb-1">
                                    Full Name
                                </label>
                                <input
                                    id="reg-name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    autoFocus
                                    autoComplete="name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-transparent transition"
                                    placeholder="John Doe"
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1">
                                    Email Address
                                </label>
                                <input
                                    id="reg-email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                    autoComplete="username"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-transparent transition"
                                    placeholder="you@example.com"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                )}
                            </div>

                            {/* Password & Confirm — side by side */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="reg-password" className="block text-sm font-medium text-slate-700 mb-1">
                                        Password
                                    </label>
                                    <input
                                        id="reg-password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                        autoComplete="new-password"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-transparent transition"
                                        placeholder="••••••••"
                                    />
                                    {errors.password && (
                                        <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-700 mb-1">
                                        Confirm
                                    </label>
                                    <input
                                        id="reg-confirm"
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        required
                                        autoComplete="new-password"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-transparent transition"
                                        placeholder="••••••••"
                                    />
                                    {errors.password_confirmation && (
                                        <p className="mt-1 text-sm text-red-600">{errors.password_confirmation}</p>
                                    )}
                                </div>
                            </div>

                            {/* Terms */}
                            <div>
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.terms}
                                        onChange={(e) => setData('terms', e.target.checked)}
                                        required
                                        className="mt-0.5 w-4 h-4 rounded border-gray-300 text-maroon-500 focus:ring-maroon-500"
                                    />
                                    <span className="text-sm text-slate-600">
                                        I agree to the{' '}
                                        <Link href="/terms" className="text-maroon-500 font-medium hover:text-maroon-600 transition">
                                            Terms of Service
                                        </Link>{' '}
                                        and{' '}
                                        <Link href="/privacy" className="text-maroon-500 font-medium hover:text-maroon-600 transition">
                                            Privacy Policy
                                        </Link>
                                    </span>
                                </label>
                                {errors.terms && (
                                    <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3.5 px-6 bg-maroon-500 hover:bg-maroon-600 text-white font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed uppercase tracking-wider text-xs"
                            >
                                {processing ? 'Creating account…' : 'Create Account'}
                            </button>
                        </form>

                        {/* Login Link */}
                        <p className="mt-8 text-center text-sm text-slate-500 font-light">
                            Already have an account?{' '}
                            <Link href="/login" className="text-maroon-500 font-semibold hover:text-maroon-600 transition">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

