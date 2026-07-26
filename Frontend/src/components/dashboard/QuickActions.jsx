import { useNavigate } from "react-router-dom";

import {
    Music2,
    CalendarPlus,
    Users,
} from "lucide-react";

function QuickActions() {

    const navigate = useNavigate();

    const actions = [

        {
            title: "Create Band",
            description: "Create and manage your band",
            icon: Music2,
            path: "/create-band",
        },

        {
            title: "Create Event",
            description: "Create a live music event",
            icon: CalendarPlus,
            path: "/events",
        },

        {
            title: "Recruitment",
            description: "Find musicians for your band",
            icon: Users,
            path: "/recruitment",
        },

    ];

    return (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {actions.map((action) => {

                const Icon = action.icon;

                return (

                    <button
                        key={action.title}
                        onClick={() => navigate(action.path)}
                        className="
                            bg-[#18212F]
                            border
                            border-[#2B314A]
                            rounded-2xl
                            p-7
                            text-left
                            transition-all
                            duration-300
                            hover:border-[#7C3AED]
                            hover:-translate-y-1
                            hover:shadow-xl
                        "
                    >

                        <div className="w-14 h-14 rounded-xl bg-[#7C3AED]/20 flex items-center justify-center">

                            <Icon
                                size={28}
                                className="text-[#A855F7]"
                            />

                        </div>

                        <h2 className="text-white text-lg font-semibold mt-6">

                            {action.title}

                        </h2>

                        <p className="text-gray-400 text-sm mt-2">

                            {action.description}

                        </p>

                    </button>

                );

            })}

        </div>

    );

}

export default QuickActions;