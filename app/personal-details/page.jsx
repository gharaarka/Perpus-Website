"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PersonalDetailsPage() {
  const router = useRouter();
  
  // State Management
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "ghara arkananta",
    gender: "male",
    school: "SMK TARUNA BHAKTI",
    level: "Junior",
    class: "X",
    profilePhoto: "/images/default_girl.png" // Default avatar
  });
  
  const [tempFormData, setTempFormData] = useState({ ...formData });
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setFormData(parsedProfile);
        setTempFormData(parsedProfile);
      } catch (error) {
        console.error("Error loading profile from localStorage:", error);
      }
    }
  }, []);

  // Validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!tempFormData.fullName || tempFormData.fullName.trim().length < 3) {
      newErrors.fullName = "Full name is required (min 3 characters)";
    }
    
    if (!tempFormData.gender) {
      newErrors.gender = "Gender is required";
    }
    
    if (!tempFormData.class) {
      newErrors.class = "Class is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Edit Mode
  const handleEdit = () => {
    setTempFormData({ ...formData });
    setIsEditing(true);
    setErrors({});
  };

  // Handle Save
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      // Simulate API call
      // await fetch('/api/user/profile', { method: 'PUT', body: JSON.stringify(tempFormData) });
      
      // Update state
      setFormData({ ...tempFormData });
      
      // Save to localStorage for persistence
      localStorage.setItem("userProfile", JSON.stringify(tempFormData));
      
      setIsEditing(false);
      
      // Show success message
      alert("Profile updated successfully");
    } catch (error) {
      alert("Failed to update profile. Please try again.");
    }
  };

  // Handle Cancel
  const handleCancel = () => {
    setTempFormData({ ...formData });
    setIsEditing(false);
    setErrors({});
  };

  // Handle Photo Upload
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    
    if (!file) return;
    
    // Validate file
    const validTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 2 * 1024 * 1024; // 2MB
    
    if (!validTypes.includes(file.type)) {
      alert("Only JPG, JPEG, and PNG files are allowed");
      return;
    }
    
    if (file.size > maxSize) {
      alert("File size must be less than 2MB");
      return;
    }
    
    // Create preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setTempFormData({ ...tempFormData, profilePhoto: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // Handle Input Change
  const handleInputChange = (field, value) => {
    setTempFormData({ ...tempFormData, [field]: value });
    // Clear error for this field
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  return (
    <div className="min-h-screen bg-indigo-700">
      {/* Header */}
      <div className="bg-indigo-800 shadow-lg sticky top-0 z-10 border-b-2 border-indigo-600">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="text-white hover:text-cyan-300 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-white">
              Personal Details
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Profile Photo */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-700 shadow-lg">
                  <img
                    src={isEditing ? tempFormData.profilePhoto : formData.profilePhoto}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                {isEditing && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 bg-indigo-700 text-white p-2 rounded-full hover:bg-indigo-800 transition-colors shadow-lg"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </button>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handlePhotoChange}
                  accept="image/jpeg,image/png,image/jpg"
                  className="hidden"
                />
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-6">
              {/* Full Name */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Full name
                  </label>
                  {!isEditing && (
                    <button
                      onClick={handleEdit}
                      className="bg-indigo-700 hover:bg-indigo-800 text-white text-xs px-4 py-1.5 rounded-full transition-colors"
                    >
                      Edit
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={isEditing ? tempFormData.fullName : formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 border-2 rounded-lg transition-colors ${
                    errors.fullName
                      ? "border-red-500"
                      : "border-gray-300 focus:border-indigo-700"
                  } ${
                    !isEditing ? "bg-gray-50 text-gray-700" : "bg-white"
                  } focus:outline-none`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Gender */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">
                  Gender
                </label>
                {isEditing ? (
                  <select
                    value={tempFormData.gender}
                    onChange={(e) => handleInputChange("gender", e.target.value)}
                    className={`w-full px-4 py-3 border-2 rounded-lg transition-colors ${
                      errors.gender
                        ? "border-red-500"
                        : "border-gray-300 focus:border-indigo-700"
                    } bg-white focus:outline-none`}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <div className="px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                    {formData.gender || "Not specified"}
                  </div>
                )}
                {errors.gender && (
                  <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
                )}
              </div>

              {/* School */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">
                  School
                </label>
                <div className="px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-50 text-gray-700">
                  {formData.school}
                </div>
              </div>

              {/* Level (Junior/Senior) */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">
                  Level
                </label>
                <div className="flex gap-3">
                  {["Junior", "Senior"].map((level) => (
                    <button
                      key={level}
                      onClick={() =>
                        isEditing && handleInputChange("level", level)
                      }
                      disabled={!isEditing}
                      className={`flex-1 py-2 rounded-full font-medium transition-colors ${
                        (isEditing ? tempFormData.level : formData.level) === level
                          ? "bg-indigo-700 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      } ${!isEditing && "cursor-not-allowed"}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Class */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-2">
                  Class
                </label>
                <div className="flex gap-3">
                  {["X", "XI", "XII"].map((classLevel) => (
                    <label
                      key={classLevel}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 rounded-lg cursor-pointer transition-colors ${
                        (isEditing ? tempFormData.class : formData.class) === classLevel
                          ? "border-indigo-700 bg-indigo-50"
                          : "border-gray-300 hover:border-indigo-700"
                      } ${!isEditing && "cursor-not-allowed opacity-60"}`}
                    >
                      <input
                        type="radio"
                        name="class"
                        value={classLevel}
                        checked={(isEditing ? tempFormData.class : formData.class) === classLevel}
                        onChange={(e) =>
                          isEditing && handleInputChange("class", e.target.value)
                        }
                        disabled={!isEditing}
                        className="w-4 h-4 text-indigo-700"
                      />
                      <span className="font-medium text-gray-700">
                        Class {classLevel}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.class && (
                  <p className="text-red-500 text-xs mt-1">{errors.class}</p>
                )}
              </div>
            </div>

            {/* Action Buttons (Edit Mode) */}
            {isEditing && (
              <div className="flex gap-3 mt-8">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
