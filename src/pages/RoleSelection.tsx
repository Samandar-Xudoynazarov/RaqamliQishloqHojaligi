import { useNavigate } from "react-router-dom";
import { ROLES } from "@/types";
import { storage } from "@/lib/storage";

export default function RoleSelection() {
  const navigate = useNavigate();

  const handleRoleSelect = (roleId: string) => {
    storage.setSelectedRole(roleId);
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen relative flex items-start justify-center"
      style={{
        backgroundImage: "url('/1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* rasm ustiga yumshoq overlay */}
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 w-full max-w-6xl px-4 py-10 md:py-14">
        {/* Title (rasmdagidek outline) */}
        <div className="text-center mb-10 md:mb-12">
          <h1
            className="font-extrabold tracking-wide text-3xl md:text-5xl lg:text-6xl"
            style={{
              color: "#ffffff",
              WebkitTextStroke: "6px rgba(22, 101, 52, 0.95)", // green outline
              textShadow: "0 6px 20px rgba(0,0,0,.35)",
            }}
          >
            Raqamli qishloq xo‘jaligi
          </h1>
        </div>

        {/* Buttons layout */}
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          {ROLES.map((role, idx) => (
            <button
              key={role.id}
              onClick={() => handleRoleSelect(role.id)}
              className={[
                // pill button look
                "group w-full rounded-2xl md:rounded-3xl",
                "px-6 md:px-8 py-6 md:py-7",
                "text-white font-semibold uppercase tracking-wide",
                "bg-gradient-to-r from-cyan-500/55 via-emerald-500/45 to-lime-500/50",
                "backdrop-blur-md border border-white/25",
                "shadow-[0_18px_40px_rgba(0,0,0,0.25)]",
                "transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]",
                "flex items-center justify-center text-center",
                // 2 ustun bo‘lganda chap-o‘ng biroz “qiyalatib” (rasmga o‘xshash)
                idx % 2 === 0 ? "md:justify-self-start md:w-[92%]" : "md:justify-self-end md:w-[92%]",
              ].join(" ")}
            >
              <span className="text-lg md:text-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                {role.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
