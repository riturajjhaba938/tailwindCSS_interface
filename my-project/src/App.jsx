import React from 'react';
import BaseButton from './components/BaseButton';
import FeatureCard from './components/FeatureCard';

export default function App() {
    return (
        <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center px-4 py-12 font-sans antialiased">
            <div className="w-full max-w-[800px] flex flex-col items-center">

                <h1 className="text-white text-5xl md:text-6xl font-extrabold text-center leading-[1.1] mb-6 tracking-tight">
                    Coding<br />Gita
                </h1>

                <p className="text-[#a1a1aa] text-base md:text-lg text-center mb-10 max-w-[600px]">
                    Smart, simple, and reliable attendance for modern classrooms.
                </p>

                <BaseButton className="mb-16">
                    Login
                </BaseButton>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-[750px]">
                    <FeatureCard
                        title="Role-based dashboards"
                        description="Admin, Mentor, and Student experiences tailored to their needs."
                    />
                    <FeatureCard
                        title="Fast and secure access"
                        description="Encrypted sessions and streamlined navigation."
                    />
                </div>

            </div>
        </div>
    );
}
