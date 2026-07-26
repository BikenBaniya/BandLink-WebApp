import { Link } from "react-router-dom";
import { Trash2, Pencil } from "lucide-react";
import { deleteRecruitment } from "../service/api";
import toast from "react-hot-toast";

function RecruitmentCard({ recruitment, onDelete }) {

    const handleDelete = async () => {

        if (!window.confirm("Are you sure you want to delete this recruitment?")) {
            return;
        }

        try {

            await deleteRecruitment(recruitment.id);

            toast.success("Recruitment deleted successfully");

            if (onDelete) {
                onDelete();
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to delete recruitment"
            );

        }

    };

    return (

        <div className="bg-[#151B2F] rounded-2xl border border-[#252C45] p-6">

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-2xl font-bold text-[#7C3AED]">

                        {recruitment.role}

                    </h2>

                    <div className="mt-4 space-y-2 text-gray-300">

                        <p>

                            <strong>Name:</strong> {recruitment.name}

                        </p>

                        <p>

                            <strong>Contact:</strong> {recruitment.contact_number}

                        </p>

                        {recruitment.band_id && (

                            <p>

                                <strong>Band ID:</strong> {recruitment.band_id}

                            </p>

                        )}

                        <p>

                            <strong>Experience:</strong> {recruitment.experience}

                        </p>

                        <p>

                            <strong>Location:</strong> {recruitment.location}

                        </p>

                        <p>

                            <strong>Description:</strong>

                            <br />

                            {recruitment.description}

                        </p>

                    </div>

                </div>

                <div className="flex gap-3">

                    <Link
                        to={`/edit-recruitment/${recruitment.id}`}
                        className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg transition"
                    >
                        <Pencil size={18} color="white" />
                    </Link>

                    <button
                        onClick={handleDelete}
                        className="bg-red-600 hover:bg-red-700 p-2 rounded-lg transition"
                    >
                        <Trash2 size={18} color="white" />
                    </button>

                </div>

            </div>

        </div>

    );

}

export default RecruitmentCard;