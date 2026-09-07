'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { PrimaryButton } from '@/components/buttons';
import { Checkbox, Input, OTPInput, PasswordInput, PhoneInput } from '@/components/forms';
import { AuthShell } from '@/features/auth/auth-shell';
import { authApi, setAccessToken } from '@/lib/auth';
import {
  forgotPasswordSchema,
  loginSchema,
  otpSchema,
  resetPasswordSchema,
  signupSchema,
  type ForgotPasswordValues,
  type LoginValues,
  type OtpValues,
  type ResetPasswordValues,
  type SignupValues,
} from '@/features/auth/schemas';
const error = (value?: { message?: string }) => value?.message;
export function LoginForm() {
  const router = useRouter();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { phone: '', password: '', rememberMe: false },
  });
  const submit = async (v: LoginValues) => {
    try {
      const r = await authApi.login({ identifier: v.phone, password: v.password });
      if (r.verificationRequired && r.verificationToken) {
        setAccessToken(r.verificationToken);
        toast.message(
          r.developmentOtp
            ? `Development code: ${r.developmentOtp}`
            : 'Check your email for a verification code.',
        );
        router.push('/verify-otp');
        return;
      }
      if (!r.accessToken) throw new Error('Unable to sign in');
      setAccessToken(r.accessToken);
      router.push(r.user.role === 'CUSTOMER' ? '/dashboard' : '/');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Unable to sign in');
    }
  };
  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to BRidge"
      description="Manage your home care, bookings, and trusted experts in one place."
    >
      <form className="space-y-5" onSubmit={form.handleSubmit(submit)}>
        <PhoneInput
          label="Phone number"
          error={error(form.formState.errors.phone)}
          {...form.register('phone')}
        />
        <PasswordInput
          label="Password"
          error={error(form.formState.errors.password)}
          {...form.register('password')}
        />
        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" {...form.register('rememberMe')} />
          <Link className="text-sm font-semibold text-emerald-700" href="/forgot-password">
            Forgot password?
          </Link>
        </div>
        <PrimaryButton className="w-full" type="submit">
          Sign in
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}
export function SignupForm() {
  const router = useRouter();
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      referralCode: '',
      terms: false,
      privacy: false,
    },
  });
  const submit = async (v: SignupValues) => {
    try {
      const [firstName, ...last] = v.fullName.trim().split(/\s+/);
      const r = await authApi.signup({
        firstName,
        lastName: last.join(' ') || '-',
        email: v.email,
        phone: v.phone,
        password: v.password,
        role: 'CUSTOMER',
      });
      setAccessToken(r.verificationToken);
      toast.message(
        r.developmentOtp
          ? `Development code: ${r.developmentOtp}`
          : 'Check your email for a verification code.',
      );
      router.push('/verify-otp');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Unable to create account');
    }
  };
  return (
    <AuthShell
      eyebrow="Get started"
      title="Create your account"
      description="A more thoughtful way to look after your home starts here."
    >
      <form className="space-y-4" onSubmit={form.handleSubmit(submit)}>
        <Input
          label="Full name"
          error={error(form.formState.errors.fullName)}
          {...form.register('fullName')}
        />
        <PhoneInput
          label="Phone number"
          error={error(form.formState.errors.phone)}
          {...form.register('phone')}
        />
        <Input
          label="Email"
          error={error(form.formState.errors.email)}
          {...form.register('email')}
        />
        <PasswordInput
          label="Password"
          error={error(form.formState.errors.password)}
          {...form.register('password')}
        />
        <PasswordInput
          label="Confirm password"
          error={error(form.formState.errors.confirmPassword)}
          {...form.register('confirmPassword')}
        />
        <Checkbox label="I agree to the Terms of Service" {...form.register('terms')} />
        <Checkbox label="I agree to the Privacy Policy" {...form.register('privacy')} />
        <PrimaryButton className="w-full" type="submit">
          Create account
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}
export function OtpForm() {
  const router = useRouter();
  const form = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: '' },
  });
  const submit = async ({ code }: OtpValues) => {
    try {
      const r = await authApi.verifyOtp(code);
      setAccessToken(r.accessToken);
      router.push(r.user.role === 'CUSTOMER' ? '/dashboard' : '/');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Verification failed');
    }
  };
  return (
    <AuthShell
      eyebrow="One more step"
      title="Verify your account"
      description="Enter the six-digit code sent to your email."
    >
      <form className="space-y-6" onSubmit={form.handleSubmit(submit)}>
        <OTPInput
          value={form.watch('code')}
          onChange={(code) => form.setValue('code', code, { shouldValidate: true })}
        />
        <PrimaryButton className="w-full" type="submit">
          Verify account
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}
export function ForgotPasswordForm() {
  const router = useRouter();
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { phone: '' },
  });
  const submit = async ({ phone }: ForgotPasswordValues) => {
    try {
      const r = await authApi.forgotPassword(phone);
      if (r.developmentResetToken)
        sessionStorage.setItem('bridge_reset_token', r.developmentResetToken);
      toast.success('If an account exists, reset instructions have been sent.');
      router.push('/reset-password');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Unable to request a reset');
    }
  };
  return (
    <AuthShell
      eyebrow="Password support"
      title="Reset your password"
      description="Enter your mobile number and we’ll guide you through the next step."
    >
      <form className="space-y-6" onSubmit={form.handleSubmit(submit)}>
        <PhoneInput
          label="Phone number"
          error={error(form.formState.errors.phone)}
          {...form.register('phone')}
        />
        <PrimaryButton className="w-full" type="submit">
          Send reset code
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}
export function ResetPasswordForm() {
  const router = useRouter();
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });
  const submit = async ({ password }: ResetPasswordValues) => {
    try {
      const token = sessionStorage.getItem('bridge_reset_token');
      if (!token) throw new Error('Your reset link is missing or expired.');
      await authApi.resetPassword(token, password);
      sessionStorage.removeItem('bridge_reset_token');
      toast.success('Password updated. Please sign in.');
      router.push('/login');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Unable to reset password');
    }
  };
  return (
    <AuthShell
      eyebrow="Choose a new password"
      title="Secure your account"
      description="Use a strong password you haven’t used elsewhere."
    >
      <form className="space-y-5" onSubmit={form.handleSubmit(submit)}>
        <PasswordInput
          label="New password"
          error={error(form.formState.errors.password)}
          {...form.register('password')}
        />
        <PasswordInput
          label="Confirm password"
          error={error(form.formState.errors.confirmPassword)}
          {...form.register('confirmPassword')}
        />
        <PrimaryButton className="w-full" type="submit">
          Save new password
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}
