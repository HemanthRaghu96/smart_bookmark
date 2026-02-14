"use client";

import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CalendarCheck } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        router.push("/dashboard");
      }
    };
    checkUser();
  }, [router]);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/dashboard`,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-yellow-50 flex items-center justify-center">
      <div className="bg-white w-[410px] h-[400px] rounded-3xl shadow-2xl p-8 relative">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg">
            <CalendarCheck className="text-white" size={26} />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-2">
          Welcome to Smart Bookmark
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Sign in to manage your bookmarks and stay organized.
        </p>
        <button
          onClick={handleGoogleLogin}
          className="w-full border border-gray-300 rounded-full py-3 flex items-center justify-center gap-3 hover:bg-gray-50 transition font-medium"
        >
          <Image
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            width={20}
            height={20}
          />
          Continue with Google
        </button>
        <p className="text-xs text-gray-500 text-center mt-6">
          By continuing, you agree to our{" "}
          <span className="underline cursor-pointer">Terms</span> and{" "}
          <span className="underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
