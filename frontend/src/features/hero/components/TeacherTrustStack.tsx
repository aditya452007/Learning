export const TeacherTrustStack = () => {
  const avatars = [
    {
      id: 1,
      name: 'Teacher 1',
      bg: 'bg-[#FCCC42]',
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 2,
      name: 'Teacher 2',
      bg: 'bg-[#BE94F5]',
      src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 3,
      name: 'Teacher 3',
      bg: 'bg-[#FF5734]',
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 4,
      name: 'Teacher 4',
      bg: 'bg-rose-400',
      src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
    },
  ];

  return (
    <div className="flex flex-col items-start md:items-end gap-2">
      <span className="font-heading text-base font-bold text-[#151313] tracking-tight">
        Certified teachers only
      </span>
      <div className="flex items-center -space-x-3.5">
        {avatars.map((avatar) => (
          <div
            key={avatar.id}
            className={`w-14 h-14 rounded-full border-2 border-[#151313] overflow-hidden ${avatar.bg} shadow-sm transform transition-transform hover:scale-110 hover:z-10`}
          >
            <img
              src={avatar.src}
              alt={avatar.name}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        {/* Count Badge */}
        <div className="w-14 h-14 rounded-full border-2 border-[#151313] bg-[#FCCC42] flex items-center justify-center font-heading text-sm font-bold text-[#151313] shadow-sm hover:scale-110 transition-transform">
          135+
        </div>
      </div>
    </div>
  );
};
