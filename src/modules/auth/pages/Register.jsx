import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getErrorMsg } from '../../../utils/helpers';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await register(form);
      if (res.success) navigate('/login');
    } catch (err) {
      toast.error(getErrorMsg(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-6 relative overflow-hidden before:content-[''] before:absolute before:rounded-full before:blur-[100px] before:opacity-15 before:pointer-events-none before:w-[600px] before:h-[600px] before:bg-primary before:-top-[200px] before:-right-[200px] after:content-[''] after:absolute after:rounded-full after:blur-[100px] after:opacity-15 after:pointer-events-none after:w-[500px] after:h-[500px] after:bg-[#a78bfa] after:-bottom-[200px] after:-left-[200px]">
      <div className="relative w-full max-w-[440px] bg-card border border-border-custom rounded-3xl py-10 px-9 shadow-[0_20px_50px_rgba(0,0,0,0.08)] animate-[slide-up_0.35s_ease]">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 bg-primary text-white rounded-[18px] grid place-items-center text-[26px] font-extrabold">T</div>
          <h1 className="text-[26px] font-bold text-text-primary mb-1.5">Create Account</h1>
          <p className="text-sm text-text-muted">Start organizing your tasks with TaskPro</p>
        </div>

        <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            name="name"
            placeholder="Viditha"
            icon={<HiOutlineUser />}
            value={form.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            icon={<HiOutlineMail />}
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            icon={<HiOutlineLockClosed />}
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
          />
          <Button type="submit" fullWidth loading={loading}>
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-text-muted mt-6">
          Already have an account? <Link to="/login" className="text-primary font-semibold no-underline hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
