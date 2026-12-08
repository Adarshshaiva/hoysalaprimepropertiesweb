/**
 * Hoysala Prime Properties (HPP) - Firebase Configuration
 * Project ID: hoysala-prime
 *
 * HOW TO CONNECT:
 * 1. Go to Firebase Console -> Project Settings (gear icon) -> Your Apps -> Web App (</>)
 * 2. Copy your firebaseConfig values (apiKey, messagingSenderId, appId, etc.) and paste below,
 *    OR click "Connect Firebase" directly inside the Admin Dashboard (admin.html).
 */
(function (window) {
    "use strict";

    var DEFAULT_CONFIG = {
        apiKey: "AIzaSyB2ByAnSsmK_omzsGGGj5Tkeu9iIwsUKzI",
        authDomain: "hoysala-prime.firebaseapp.com",
        projectId: "hoysala-prime",
        storageBucket: "hoysala-prime.firebasestorage.app",
        messagingSenderId: "739598925595",
        appId: "1:739598925595:web:f41312bd0fd4721b99ddbe",
        measurementId: "G-G2KBVJ2NPB"
    };

    var activeConfig = DEFAULT_CONFIG;
    try {
        var saved = window.localStorage.getItem("hpp_firebase_config_override");
        if (saved) {
            var parsed = JSON.parse(saved);
            if (parsed && parsed.apiKey && parsed.projectId) {
                activeConfig = parsed;
            }
        }
    } catch (e) {}

    window.HPP_FIREBASE_CONFIG = activeConfig;
})(window);
