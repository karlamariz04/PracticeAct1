function EducationalBackground ({elementary, elementaryYear, juniorHigh, juniorHighYear,
seniorHigh, seniorHighYear,college, collegeYear}){

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50 p-8">
            <div className="max-w-2xl mx-auto">
                <div className="relative mb-12">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-pink-200 rounded-full opacity-60"></div>
                    <div className="absolute -bottom-2 -right-6 w-8 h-8 bg-purple-200 rounded-full opacity-60"></div>
                    <h1 className="text-4xl font-light text-pink-900 mb-2">
                        Educational Background
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full"></div>
                </div>
                
                <div className="space-y-6">
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">📚</span>
                            <div className="flex-1">
                                <p className="text-xs text-purple-600 uppercase tracking-widest font-semibold mb-2">Elementary School</p>
                                <p className="text-lg text-purple-900 font-medium">{elementary}</p>
                                <p className="text-sm text-pink-600 mt-2">{elementaryYear}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">✏️</span>
                            <div className="flex-1">
                                <p className="text-xs text-pink-600 uppercase tracking-widest font-semibold mb-2">Junior High School</p>
                                <p className="text-lg text-purple-900 font-medium">{juniorHigh}</p>
                                <p className="text-sm text-purple-600 mt-2">{juniorHighYear}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">🎓</span>
                            <div className="flex-1">
                                <p className="text-xs text-purple-600 uppercase tracking-widest font-semibold mb-2">Senior High School</p>
                                <p className="text-lg text-purple-900 font-medium">{seniorHigh}</p>
                                <p className="text-sm text-pink-600 mt-2">{seniorHighYear}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">🏫</span>
                            <div className="flex-1">
                                <p className="text-xs text-pink-600 uppercase tracking-widest font-semibold mb-2">College</p>
                                <p className="text-lg text-purple-900 font-medium">{college}</p>
                                <p className="text-sm text-purple-600 mt-2">{collegeYear}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            
    );

}

export default EducationalBackground;