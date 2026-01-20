function PersonalInformation ({firstName, lastName, middleName,address,birthdate}){

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-pink-50 p-8">
            <div className="max-w-2xl mx-auto">
                <div className="relative mb-12">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-purple-200 rounded-full opacity-60"></div>
                    <div className="absolute -bottom-2 -right-6 w-8 h-8 bg-pink-200 rounded-full opacity-60"></div>
                    <h1 className="text-4xl font-light text-purple-900 mb-2">
                        Personal Information
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full"></div>
                </div>
                
                <div className="space-y-6">
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-200 hover:shadow-lg transition-shadow duration-300">
                        <p className="text-xs text-purple-600 uppercase tracking-widest font-semibold mb-2">✨ First Name</p>
                        <p className="text-lg text-purple-900">{firstName}</p>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-shadow duration-300">
                        <p className="text-xs text-pink-600 uppercase tracking-widest font-semibold mb-2">💜 Middle Name</p>
                        <p className="text-lg text-purple-900">{middleName}</p>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-200 hover:shadow-lg transition-shadow duration-300">
                        <p className="text-xs text-purple-600 uppercase tracking-widest font-semibold mb-2">✨ Last Name</p>
                        <p className="text-lg text-purple-900">{lastName}</p>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-shadow duration-300">
                        <p className="text-xs text-pink-600 uppercase tracking-widest font-semibold mb-2">📍 Address</p>
                        <p className="text-lg text-purple-900">{address}</p>
                    </div>
                    
                    <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-6 border-2 border-pink-200 hover:shadow-lg transition-shadow duration-300">
                        <p className="text-xs text-purple-600 uppercase tracking-widest font-semibold mb-2">🎂 Birthdate</p>
                        <p className="text-lg text-purple-900">{birthdate}</p>
                    </div>
                </div>
            </div>
        </div>
     
    );
    }

export default PersonalInformation;