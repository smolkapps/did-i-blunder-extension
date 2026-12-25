"""Native chess-terminology locale definitions (Part 3: Indic, Southeast Asian, Burmese, and East Asian CJK)."""

from __future__ import annotations

LOCALES_PART3: dict[str, dict[str, object]] = {
    "hi": {
        "messages": {
            "appName": "क्या मैंने भारी चूक की?",
            "appDesc": "लोकल Stockfish इंजन से आपके लाइव शतरंज खेल पर नज़र रखता है और भारी चूक होते ही तुरंत बताता है। कोई डेटा ब्राउज़र से बाहर नहीं जाता।",
            "popupSubtitle": "लोकल Stockfish खेल का विश्लेषण करता है। डेटा ब्राउज़र में रहता है।",
            "settingEnabled": "सक्रिय",
            "settingAnnounceOpponent": "विपक्षी की गलतियाँ भी दिखाएँ",
            "settingEngineDepth": "इंजन गहराई: $DEPTH$",
            "thresholdsLegend": "सीमाएँ (सेंटीपॉन)",
            "severityOk": "ठीक",
            "severityInaccuracy": "अशुद्धि",
            "severityMistake": "गलती",
            "severityBlunder": "भारी चूक",
            "playerYou": "आप",
            "playerOpponent": "विपक्षी",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "मूल्यांकन",
            "labelBestMove": "सर्वश्रेष्ठ चाल",
            "toastBestMove": "सर्वश्रेष्ठ चाल: $MOVE$",
        },
        "store_description": (
            "क्या मैंने भारी चूक की? आपके लाइव शतरंज बोर्ड पर नज़र रखता है और जैसे ही कोई चाल स्थिति बिगाड़ती है, ब्राउज़र के भीतर चलने वाले लोकल Stockfish इंजन की मदद से तुरंत सचेत करता है।\n\n"
            "मुख्य विशेषताएँ:\n"
            "• Lichess, Chess.com और Chessable पर आपके मोहरों के रंग और बोर्ड स्थिति की स्वतः पहचान।\n"
            "• हर चाल के बाद चाल चलने वाले खिलाड़ी के दृष्टिकोण से लोकल Stockfish मूल्यांकन।\n"
            "• अशुद्धि (?!), गलती (?) और भारी चूक (??) के लिए स्क्रीन के कोने में त्वरित सूचना, साथ में मूल्यांकन का अंतर और सर्वश्रेष्ठ चाल।\n"
            "• पॉपअप सेटिंग्स: निगरानी चालू/बंद करें, विपक्षी की चालें दिखाएँ, इंजन गहराई (4–22) चुनें और सेंटीपॉन सीमाएँ बदलें।\n\n"
            "गोपनीयता:\n"
            "• 100% लोकल ब्राउज़र विश्लेषण। कोई भी बोर्ड स्थिति या चाल आपके डिवाइस से बाहर नहीं भेजी जाती।"
        ),
    },
    "mr": {
        "messages": {
            "appName": "माझी मोठी चूक झाली का?",
            "appDesc": "स्थानिक Stockfish इंजिनद्वारे तुमच्या थेट बुद्धिबळ डावावर लक्ष ठेवते आणि मोठी चूक होताच कळवते. कोणताही डेटा बाहेर जात नाही.",
            "popupSubtitle": "स्थानिक Stockfish तुमचा डाव पाहते. डेटा ब्राउझरमध्येच राहतो.",
            "settingEnabled": "सक्रिय",
            "settingAnnounceOpponent": "प्रतिस्पर्ध्याच्या चुका दर्शवा",
            "settingEngineDepth": "इंजिन खोली: $DEPTH$",
            "thresholdsLegend": "मर्यादा (सेंटीपॉन)",
            "severityOk": "ठीक",
            "severityInaccuracy": "सूक्ष्म चूक",
            "severityMistake": "चूक",
            "severityBlunder": "मोठी चूक",
            "playerYou": "तुम्ही",
            "playerOpponent": "प्रतिस्पर्धी",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "मूल्यांकन",
            "labelBestMove": "सर्वोत्तम चाल",
            "toastBestMove": "सर्वोत्तम चाल: $MOVE$",
        },
        "store_description": (
            "माझी मोठी चूक झाली का? तुमच्या थेट बुद्धिबळ पटावर लक्ष ठेवते आणि एखाद्या चालीमुळे स्थिती खालावताच ब्राउझरमधील स्थानिक Stockfish इंजिनच्या मदतीने लगेच सूचना देते.\n\n"
            "प्रमुख वैशिष्ट्ये:\n"
            "• Lichess, Chess.com आणि Chessable वर सोंगट्यांचा रंग व पटाची स्थिती आपोआप ओळखते.\n"
            "• प्रत्येक चालीनंतर चाल खेळणाऱ्या खेळाडूच्या दृष्टीने स्थानिक मूल्यांकन.\n"
            "• सूक्ष्म चूक (?!), चूक (?) आणि मोठी चूक (??) यांसाठी तात्काळ सूचना, मूल्यांकन फरक आणि सर्वोत्तम चाल यांसह.\n"
            "• सोयीस्कर सेटिंग्ज: विश्लेषण सुरू/बंद करा, प्रतिस्पर्ध्याच्या चाली दर्शवा, इंजिन खोली (4–22) निवडा आणि सेंटीपॉन मर्यादा ठरवा.\n\n"
            "गोपनीयता:\n"
            "• 100% स्थानिक विश्लेषण. कोणतीही स्थिती किंवा चाल तुमच्या ब्राउझरबाहेर पाठवली जात नाही."
        ),
    },
    "bn": {
        "messages": {
            "appName": "আমি কি মারাত্মক ভুল করলাম?",
            "appDesc": "লোকাল Stockfish ইঞ্জিন দিয়ে আপনার লাইভ দাবা খেলা পর্যবেক্ষণ করে এবং মারাত্মক ভুল হলেই জানায়। কোনো ডেটা ব্রাউজারের বাইরে যায় না।",
            "popupSubtitle": "লোকাল Stockfish আপনার খেলা বিশ্লেষণ করে। কিছুই বাইরে যায় না।",
            "settingEnabled": "চালু",
            "settingAnnounceOpponent": "প্রতিপক্ষের ভুলও জানান",
            "settingEngineDepth": "ইঞ্জিন গভীরতা: $DEPTH$",
            "thresholdsLegend": "সীমা (সেন্টিপন)",
            "severityOk": "ঠিক আছে",
            "severityInaccuracy": "অনির্ভুলতা",
            "severityMistake": "ভুল",
            "severityBlunder": "মারাত্মক ভুল",
            "playerYou": "আপনি",
            "playerOpponent": "প্রতিপক্ষ",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "মূল্যায়ন",
            "labelBestMove": "সেরা চাল",
            "toastBestMove": "সেরা চাল: $MOVE$",
        },
        "store_description": (
            "আমি কি মারাত্মক ভুল করলাম? আপনার লাইভ দাবা বোর্ড পর্যবেক্ষণ করে এবং কোনো চালে পজিশন বড়ভাবে খারাপ হলে ব্রাউজারের ভেতরে চলা লোকাল Stockfish ইঞ্জিন দিয়ে সঙ্গে সঙ্গে সতর্ক করে।\n\n"
            "মূল বৈশিষ্ট্য:\n"
            "• Lichess, Chess.com এবং Chessable-এ স্বয়ংক্রিয়ভাবে ঘুঁটির রঙ ও বোর্ডের অবস্থান শনাক্তকরণ।\n"
            "• প্রতিটি চালের পরে চাল দেওয়া খেলোয়াড়ের দৃষ্টিকোণ থেকে লোকাল Stockfish মূল্যায়ন।\n"
            "• অনির্ভুলতা (?!), ভুল (?) এবং মারাত্মক ভুল (??) এর জন্য তাৎক্ষণিক নোটিফিকেশন, মূল্যায়ন পরিবর্তন এবং সেরা চালসহ।\n"
            "• পপআপ সেটিংস: পর্যবেক্ষণ চালু/বন্ধ করুন, প্রতিপক্ষের চাল দেখুন, ইঞ্জিন গভীরতা (4–22) ঠিক করুন এবং সেন্টিপন সীমা কাস্টমাইজ করুন।\n\n"
            "গোপনীয়তা:\n"
            "• 100% লোকাল বিশ্লেষণ। কোনো বোর্ড পজিশন বা খেলার তথ্য আপনার ব্রাউজার ছেড়ে বাইরে যায় না।"
        ),
    },
    "gu": {
        "messages": {
            "appName": "શું મેં ગંભીર ભૂલ કરી?",
            "appDesc": "સ્થાનિક Stockfish એન્જિનથી તમારી લાઇવ ચેસ રમત તપાસે છે અને ગંભીર ભૂલ થતાં જ તરત જણાવે છે. કોઈ ડેટા બ્રાઉઝરની બહાર જતો નથી.",
            "popupSubtitle": "સ્થાનિક Stockfish રમત તપાસે છે. કોઈ ડેટા બહાર જતો નથી.",
            "settingEnabled": "સક્રિય",
            "settingAnnounceOpponent": "હરીફની ચાલ પણ જણાવો",
            "settingEngineDepth": "એન્જિન ઊંડાઈ: $DEPTH$",
            "thresholdsLegend": "મર્યાદા (સેન્ટિપોન)",
            "severityOk": "બરાબર",
            "severityInaccuracy": "અચોક્કસતા",
            "severityMistake": "ભૂલ",
            "severityBlunder": "ગંભીર ભૂલ",
            "playerYou": "તમે",
            "playerOpponent": "હરીફ",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "મૂલ્યાંકન",
            "labelBestMove": "શ્રેષ્ઠ ચાલ",
            "toastBestMove": "શ્રેષ્ઠ ચાલ: $MOVE$",
        },
        "store_description": (
            "શું મેં ગંભીર ભૂલ કરી? તમારા લાઇવ ચેસ બોર્ડ પર નજર રાખે છે અને કોઈ ચાલથી સ્થિતિ બગડે ત્યારે બ્રાઉઝરમાં ચાલતા સ્થાનિક Stockfish એન્જિન વડે તરત જ ચેતવણી આપે છે.\n\n"
            "મુખ્ય વિશેષતાઓ:\n"
            "• Lichess, Chess.com અને Chessable પર તમારા મહોરાંનો રંગ અને બોર્ડની સ્થિતિ આપમેળે ઓળખે છે.\n"
            "• દરેક ચાલ પછી ચાલ રમનાર ખેલાડીના દૃષ્ટિકોણથી સ્થાનિક મૂલ્યાંકન.\n"
            "• અચોક્કસતા (?!), ભૂલ (?) અને ગંભીર ભૂલ (??) માટે તાત્કાલિક સૂચના, મૂલ્યાંકન તફાવત અને શ્રેષ્ઠ ચાલ સાથે.\n"
            "• સરળ સેટિંગ્સ: દેખરેખ ચાલુ/બંધ કરો, હરીફની ભૂલો જુઓ, એન્જિન ઊંડાઈ (4–22) ગોઠવો અને સેન્ટિપોન મર્યાદા બદલો.\n\n"
            "ગોપનીયતા:\n"
            "• 100% સ્થાનિક બ્રાઉઝર વિશ્લેષણ. કોઈ પણ બોર્ડ સ્થિતિ કે ચાલ તમારા ઉપકરણની બહાર મોકલાતી નથી."
        ),
    },
    "kn": {
        "messages": {
            "appName": "ನಾನು ಗಂಭೀರ ತಪ್ಪು ಮಾಡಿದೆನೇ?",
            "appDesc": "ಸ್ಥಳೀಯ Stockfish ಎಂಜಿನ್ ಮೂಲಕ ನಿಮ್ಮ ಲೈವ್ ಚೆಸ್ ಆಟವನ್ನು ಗಮನಿಸಿ ಗಂಭೀರ ತಪ್ಪು ತಕ್ಷಣ ತಿಳಿಸುತ್ತದೆ. ಯಾವುದೇ ಡೇಟಾ ಬ್ರೌಸರ್ ಬಿಟ್ಟು ಹೋಗುವುದಿಲ್ಲ.",
            "popupSubtitle": "ಸ್ಥಳೀಯ Stockfish ಆಟವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ. ಡೇಟಾ ಹೊರಹೋಗುವುದಿಲ್ಲ.",
            "settingEnabled": "ಸಕ್ರಿಯ",
            "settingAnnounceOpponent": "ಎದುರಾಳಿಯ ನಡೆಗಳನ್ನೂ ತಿಳಿಸಿ",
            "settingEngineDepth": "ಎಂಜಿನ್ ಆಳ: $DEPTH$",
            "thresholdsLegend": "ಮಿತಿಗಳು (ಸೆಂಟಿಪಾನ್)",
            "severityOk": "ಸರಿ",
            "severityInaccuracy": "ಅನಿಖರತೆ",
            "severityMistake": "ತಪ್ಪು",
            "severityBlunder": "ಗಂಭೀರ ತಪ್ಪು",
            "playerYou": "ನೀವು",
            "playerOpponent": "ಎದುರಾಳಿ",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "ಮೌಲ್ಯಮಾಪನ",
            "labelBestMove": "ಅತ್ಯುತ್ತಮ ನಡೆ",
            "toastBestMove": "ಅತ್ಯುತ್ತಮ ನಡೆ: $MOVE$",
        },
        "store_description": (
            "ನಾನು ಗಂಭೀರ ತಪ್ಪು ಮಾಡಿದೆನೇ? ನಿಮ್ಮ ಲೈವ್ ಚೆಸ್ ಬೋರ್ಡ್ ಅನ್ನು ಗಮನಿಸುತ್ತದೆ ಮತ್ತು ಒಂದು ನಡೆ ಸ್ಥಿತಿಯನ್ನು ತೀವ್ರವಾಗಿ ಕುಗ್ಗಿಸಿದ ತಕ್ಷಣ ಬ್ರೌಸರ್ ಒಳಗಿನ ಸ್ಥಳೀಯ Stockfish ಎಂಜಿನ್ ಮೂಲಕ ಎಚ್ಚರಿಸುತ್ತದೆ.\n\n"
            "ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು:\n"
            "• Lichess, Chess.com ಮತ್ತು Chessable ನಲ್ಲಿ ನಿಮ್ಮ ಕಾಯಿಗಳ ಬಣ್ಣ ಹಾಗೂ ಸ್ಥಿತಿಯ ಸ್ವಯಂ ಗುರುತಿಸುವಿಕೆ.\n"
            "• ಪ್ರತಿ ನಡೆಯ ನಂತರ ನಡೆ ಆಡಿದ ಆಟಗಾರನ ದೃಷ್ಟಿಕೋನದಿಂದ ಸ್ಥಳೀಯ ಮೌಲ್ಯಮಾಪನ.\n"
            "• ಅನಿಖರತೆ (?!), ತಪ್ಪು (?) ಮತ್ತು ಗಂಭೀರ ತಪ್ಪು (??) ಕುರಿತು ತಕ್ಷಣದ ಸೂಚನೆಗಳು, ಮೌಲ್ಯಮಾಪನ ವ್ಯತ್ಯಾಸ ಮತ್ತು ಅತ್ಯುತ್ತಮ ನಡೆ ಸಹಿತ.\n"
            "• ಪಾಪ್‌ಅಪ್ ನಿಯಂತ್ರಣಗಳು: ವಿಶ್ಲೇಷಣೆ ಆನ್/ಆಫ್ ಮಾಡಿ, ಎದುರಾಳಿಯ ತಪ್ಪುಗಳನ್ನು ತೋರಿಸಿ, ಎಂಜಿನ್ ಆಳ (4–22) ಮತ್ತು ಸೆಂಟಿಪಾನ್ ಮಿತಿಗಳನ್ನು ಹೊಂದಿಸಿ.\n\n"
            "ಗೌಪ್ಯತೆ:\n"
            "• 100% ಸ್ಥಳೀಯ ವಿಶ್ಲೇಷಣೆ. ಯಾವುದೇ ಬೋರ್ಡ್ ಸ್ಥಿತಿ ಅಥವಾ ನಡೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಿಂದ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ."
        ),
    },
    "ml": {
        "messages": {
            "appName": "ഗുരുതര പിഴവ് പറ്റിയോ?",
            "appDesc": "ലോക്കൽ Stockfish ഉപയോഗിച്ച് നിങ്ങളുടെ ലൈവ് ചെസ്സ് കളി നിരീക്ഷിച്ച് ഗുരുതര പിഴവ് ഉടൻ അറിയിക്കുന്നു. ഡാറ്റ പുറത്തുപോകില്ല.",
            "popupSubtitle": "ലോക്കൽ Stockfish കളി വിലയിരുത്തുന്നു. ഡാറ്റ ബ്രൗസറിൽ തുടരുന്നു.",
            "settingEnabled": "സജീവം",
            "settingAnnounceOpponent": "എതിരാളിയുടെ നീക്കങ്ങളും അറിയിക്കുക",
            "settingEngineDepth": "എഞ്ചിൻ ആഴം: $DEPTH$",
            "thresholdsLegend": "പരിധികൾ (സെന്റിപോൺ)",
            "severityOk": "ശരി",
            "severityInaccuracy": "സൂക്ഷ്മപിഴവ്",
            "severityMistake": "പിഴവ്",
            "severityBlunder": "ഗുരുതര പിഴവ്",
            "playerYou": "നിങ്ങൾ",
            "playerOpponent": "എതിരാളി",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "വിലയിരുത്തൽ",
            "labelBestMove": "മികച്ച നീക്കം",
            "toastBestMove": "മികച്ച നീക്കം: $MOVE$",
        },
        "store_description": (
            "ഗുരുതര പിഴവ് പറ്റിയോ? നിങ്ങളുടെ ലൈവ് ചെസ്സ് ബോർഡ് നിരീക്ഷിക്കുകയും ഒരു നീക്കം നില വഷളാക്കുമ്പോൾ ബ്രൗസറിനുള്ളിൽ പ്രവർത്തിക്കുന്ന ലോക്കൽ Stockfish എഞ്ചിൻ വഴി ഉടൻ അറിയിക്കുകയും ചെയ്യുന്നു.\n\n"
            "പ്രധാന സവിശേഷതകൾ:\n"
            "• Lichess, Chess.com, Chessable എന്നിവയിൽ കരുക്കളുടെ നിറവും ബോർഡ് നിലയും സ്വയം തിരിച്ചറിയുന്നു.\n"
            "• ഓരോ നീക്കത്തിനും ശേഷം നീക്കം നടത്തിയ ആളുടെ കാഴ്ചപ്പാടിൽ ലോക്കൽ വിലയിരുത്തൽ.\n"
            "• സൂക്ഷ്മപിഴവ് (?!), പിഴവ് (?), ഗുരുതര പിഴവ് (??) എന്നിവയ്ക്കുള്ള തത്സമയ അറിയിപ്പുകൾ, വിലയിരുത്തൽ മാറ്റവും മികച്ച നീക്കം നിർദ്ദേശവും സഹിതം.\n"
            "• ക്രമീകരണങ്ങൾ: നിരീക്ഷണം ഓൺ/ഓഫ് ചെയ്യുക, എതിരാളിയുടെ പിഴവുകൾ കാണിക്കുക, എഞ്ചിൻ ആഴം (4–22), സെന്റിപോൺ പരിധികൾ എന്നിവ മാറ്റുക.\n\n"
            "സ്വകാര്യത:\n"
            "• 100% ലോക്കൽ വിശകലനം. ഒരു നീക്കമോ ബോർഡ് വിവരമോ നിങ്ങളുടെ ബ്രൗസറിന് പുറത്തേക്ക് പോകുന്നില്ല."
        ),
    },
    "ta": {
        "messages": {
            "appName": "பெரும் பிழை செய்தேனா?",
            "appDesc": "உள்ளூர் Stockfish மூலம் உங்கள் நேரடி சதுரங்க ஆட்டத்தைக் கண்காணித்து பெரும் பிழையை உடனே தெரிவிக்கும். தரவு வெளியேறாது.",
            "popupSubtitle": "உள்ளூர் Stockfish ஆட்டத்தை ஆராய்கிறது. எதுவும் வெளியேறாது.",
            "settingEnabled": "இயக்கப்பட்டது",
            "settingAnnounceOpponent": "எதிராளியின் நகர்வுகளையும் அறிவி",
            "settingEngineDepth": "இஞ்சின் ஆழம்: $DEPTH$",
            "thresholdsLegend": "வரம்புகள் (சென்டிபான்)",
            "severityOk": "சரி",
            "severityInaccuracy": "துல்லியமின்மை",
            "severityMistake": "பிழை",
            "severityBlunder": "பெரும் பிழை",
            "playerYou": "நீங்கள்",
            "playerOpponent": "எதிராளி",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "மதிப்பீடு",
            "labelBestMove": "சிறந்த நகர்வு",
            "toastBestMove": "சிறந்த நகர்வு: $MOVE$",
        },
        "store_description": (
            "பெரும் பிழை செய்தேனா? உங்கள் நேரடி சதுரங்கப் பலகையைக் கண்காணித்து, ஒரு நகர்வு நிலையைப் பெரிதும் பாதிக்கும் தருணத்தில் உலாவியில் இயங்கும் உள்ளூர் Stockfish இஞ்சின் மூலம் உடனடியாக எச்சரிக்கிறது.\n\n"
            "முக்கிய அம்சங்கள்:\n"
            "• Lichess, Chess.com மற்றும் Chessable தளங்களில் உங்கள் காய்களின் நிறம் மற்றும் பலகை நிலையைத் தானாகக் கண்டறிதல்.\n"
            "• ஒவ்வொரு நகர்வுக்குப் பிறகும் நகர்த்தியவரின் பார்வையில் உள்ளூர் மதிப்பீடு.\n"
            "• துல்லியமின்மை (?!), பிழை (?) மற்றும் பெரும் பிழை (??) ஆகியவற்றை மதிப்பீடு மாற்றம் மற்றும் சிறந்த நகர்வு தகவலுடன் காட்டும் உடனடி அறிவிப்புகள்.\n"
            "• எளிய அமைப்புகள்: கண்காணிப்பை இயக்கு/நிறுத்து, எதிராளியின் பிழைகளைக் காட்டு, இஞ்சின் ஆழம் (4–22) மற்றும் சென்டிபான் வரம்புகளை மாற்று.\n\n"
            "தனியுரிமை:\n"
            "• 100% உள்ளூர் பகுப்பாய்வு. எந்தப் பலகை நிலையும் நகர்வும் உங்கள் உலாவியை விட்டு வெளியே செல்வதில்லை."
        ),
    },
    "te": {
        "messages": {
            "appName": "నేను తీవ్ర తప్పిదం చేశానా?",
            "appDesc": "లోకల్ Stockfish ఇంజిన్‌తో మీ లైవ్ చెస్ గేమ్‌ను గమనిస్తూ తీవ్ర తప్పిదం జరిగిన వెంటనే చెబుతుంది. డేటా బ్రౌజర్ దాటి వెళ్లదు.",
            "popupSubtitle": "లోకల్ Stockfish మీ ఆటను విశ్లేషిస్తుంది. ఏ డేటా బయటకు వెళ్లదు.",
            "settingEnabled": "ప్రారంభించబడింది",
            "settingAnnounceOpponent": "ప్రత్యర్థి ఎత్తులను కూడా చూపు",
            "settingEngineDepth": "ఇంజిన్ లోతు: $DEPTH$",
            "thresholdsLegend": "పరిమితులు (సెంటిపాన్)",
            "severityOk": "సరే",
            "severityInaccuracy": "అఖచ్చితత్వం",
            "severityMistake": "తప్పు",
            "severityBlunder": "తీవ్ర తప్పిదం",
            "playerYou": "మీరు",
            "playerOpponent": "ప్రత్యర్థి",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "మూల్యాంకనం",
            "labelBestMove": "ఉత్తమ ఎత్తు",
            "toastBestMove": "ఉత్తమ ఎత్తు: $MOVE$",
        },
        "store_description": (
            "నేను తీవ్ర తప్పిదం చేశానా? మీ లైవ్ చెస్ బోర్డును గమనిస్తూ, ఏదైనా ఎత్తు వల్ల పొజిషన్ బాగా దెబ్బతిన్న వెంటనే బ్రౌజర్‌లో నడిచే లోకల్ Stockfish ఇంజిన్ సహాయంతో అప్రమత్తం చేస్తుంది.\n\n"
            "ముఖ్య లక్షణాలు:\n"
            "• Lichess, Chess.com మరియు Chessable లో మీ పావుల రంగు మరియు బోర్డు స్థితిని స్వయంచాలకంగా గుర్తిస్తుంది.\n"
            "• ప్రతి ఎత్తు తర్వాత ఆడిన ఆటగాడి కోణం నుంచి లోకల్ మూల్యాంకనం.\n"
            "• అఖచ్చితత్వం (?!), తప్పు (?) మరియు తీవ్ర తప్పిదం (??) వివరాలను మూల్యాంకనం తేడా మరియు ఉత్తమ ఎత్తు సూచనతో తక్షణమే చూపుతుంది.\n"
            "• అనుకూల సెట్టింగ్‌లు: విశ్లేషణ ఆన్/ఆఫ్ చేయండి, ప్రత్యర్థి తప్పులను చూడండి, ఇంజిన్ లోతు (4–22) మరియు సెంటిపాన్ పరిమితులను మార్చుకోండి.\n\n"
            "గోప్యత:\n"
            "• 100% లోకల్ విశ్లేషణ. ఏ బోర్డు పొజిషన్ లేదా ఎత్తు మీ బ్రౌజర్ బయటకు పంపబడదు."
        ),
    },
    "th": {
        "messages": {
            "appName": "ฉันเดินพลาดร้ายแรงไหม?",
            "appDesc": "วิเคราะห์หมากรุกสดด้วย Stockfish ในเครื่องและแจ้งเตือนทันทีเมื่อเดินพลาดร้ายแรง ไม่มีข้อมูลออกจากเบราว์เซอร์ของคุณ",
            "popupSubtitle": "Stockfish ในเครื่องดูแลกระดานของคุณ ไม่มีข้อมูลส่งออกภายนอก",
            "settingEnabled": "เปิดใช้งาน",
            "settingAnnounceOpponent": "แจ้งเตือนตาเดินของคู่แข่ง",
            "settingEngineDepth": "ความลึกของเอนจิน: $DEPTH$",
            "thresholdsLegend": "เกณฑ์ตัดสิน (เซนติพอน)",
            "severityOk": "ปกติ",
            "severityInaccuracy": "ไม่แม่นยำ",
            "severityMistake": "เดินพลาด",
            "severityBlunder": "พลาดร้ายแรง",
            "playerYou": "คุณ",
            "playerOpponent": "คู่แข่ง",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "การประเมิน",
            "labelBestMove": "ตาเดินที่ดีที่สุด",
            "toastBestMove": "ตาเดินที่ดีที่สุด: $MOVE$",
        },
        "store_description": (
            "ฉันเดินพลาดร้ายแรงไหม? ติดตามกระดานหมากรุกสากลแบบสดและแจ้งเตือนทันทีเมื่อตาเดินทำให้เสียเปรียบอย่างมาก โดยใช้เอนจิน Stockfish ที่ทำงานภายในเบราว์เซอร์ของคุณเอง\n\n"
            "คุณสมบัติหลัก:\n"
            "• ตรวจจับสีหมากและอ่านตำแหน่งบนกระดานอัตโนมัติบน Lichess, Chess.com และ Chessable\n"
            "• คำนวณ การประเมิน ด้วย Stockfish ในเครื่องหลังทุกตาเดินในมุมมองของผู้ที่เพิ่งเดิน\n"
            "• แจ้งเตือนมุมหน้าจอสำหรับ ไม่แม่นยำ (?!), เดินพลาด (?) และ พลาดร้ายแรง (??) พร้อมส่วนต่าง การประเมิน และ ตาเดินที่ดีที่สุด\n"
            "• ปรับแต่งได้ในป๊อปอัป: เปิด/ปิดการทำงาน แจ้งเตือนคู่แข่ง ตั้งค่า ความลึกของเอนจิน (4–22) และกำหนดเกณฑ์เซนติพอน\n\n"
            "ความเป็นส่วนตัว:\n"
            "• ประมวลผลในเครื่อง 100% ไม่มีตำแหน่งหมากหรือข้อมูลเกมถูกส่งออกจากเบราว์เซอร์"
        ),
    },
    "vi": {
        "messages": {
            "appName": "Tôi vừa đi sai lầm nặng?",
            "appDesc": "Theo dõi ván cờ vua trực tiếp bằng Stockfish cục bộ và báo ngay khi bạn đi sai lầm nặng. Không dữ liệu nào rời trình duyệt.",
            "popupSubtitle": "Stockfish cục bộ phân tích ván cờ. Không gì rời trình duyệt.",
            "settingEnabled": "Đã bật",
            "settingAnnounceOpponent": "Báo cả nước đi của đối thủ",
            "settingEngineDepth": "Độ sâu engine: $DEPTH$",
            "thresholdsLegend": "Ngưỡng (centipawn)",
            "severityOk": "Ổn",
            "severityInaccuracy": "Không chính xác",
            "severityMistake": "Sai lầm",
            "severityBlunder": "Sai lầm nghiêm trọng",
            "playerYou": "Bạn",
            "playerOpponent": "Đối thủ",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "Đánh giá",
            "labelBestMove": "Nước đi tốt nhất",
            "toastBestMove": "Nước đi tốt nhất: $MOVE$",
        },
        "store_description": (
            "Tôi vừa đi sai lầm nặng? theo dõi bàn cờ vua trực tiếp của bạn và cảnh báo ngay khoảnh khắc một nước cờ làm tụt thế trận, sử dụng engine Stockfish chạy cục bộ ngay trong trình duyệt.\n\n"
            "Tính năng chính:\n"
            "• Tự động nhận diện màu quân và đọc thế cờ trên Lichess, Chess.com và Chessable.\n"
            "• Đánh giá Stockfish cục bộ sau mỗi nước đi theo góc nhìn của bên vừa đi.\n"
            "• Thông báo gọn ở góc màn hình phân loại Không chính xác (?!), Sai lầm (?) và Sai lầm nghiêm trọng (??), kèm mức chênh lệch Đánh giá và Nước đi tốt nhất.\n"
            "• Tùy chỉnh linh hoạt: bật/tắt theo dõi, báo lỗi của đối thủ, chỉnh Độ sâu engine (4–22) và đặt ngưỡng centipawn.\n\n"
            "Quyền riêng tư:\n"
            "• Phân tích cục bộ 100%. Không thế cờ hay nước đi nào rời khỏi trình duyệt của bạn."
        ),
    },
    "ja": {
        "messages": {
            "appName": "今のは大悪手？",
            "appDesc": "ローカルStockfishが対局中のチェス盤を監視し、大悪手を指した瞬間に通知します。対局データはブラウザ外へ送信されません。",
            "popupSubtitle": "ローカルStockfishが対局を解析します。外部送信は一切ありません。",
            "settingEnabled": "有効",
            "settingAnnounceOpponent": "相手のミスも通知する",
            "settingEngineDepth": "解析深度: $DEPTH$",
            "thresholdsLegend": "しきい値（センチポーン）",
            "severityOk": "良好",
            "severityInaccuracy": "疑問手",
            "severityMistake": "悪手",
            "severityBlunder": "大悪手",
            "playerYou": "あなた",
            "playerOpponent": "相手",
            "toastHeadline": "$PLAYER$：$JUDGMENT$",
            "labelEvaluation": "評価値",
            "labelBestMove": "最善手",
            "toastBestMove": "最善手：$MOVE$",
        },
        "store_description": (
            "「今のは大悪手？」は、進行中のオンラインチェス盤面をリアルタイムで見守り、形勢を大きく損なう一手を指した瞬間にブラウザ内のローカルStockfishエンジンで通知する拡張機能です。\n\n"
            "主な機能：\n"
            "• Lichess、Chess.com、Chessableで手番の色と局面を自動認識します。\n"
            "• 1手ごとに指した側の視点へ正規化したローカルUCI評価値を算出します。\n"
            "• 疑問手（?!）・悪手（?）・大悪手（??）を画面隅のトーストで即座に表示し、評価値の変動幅と逃した最善手も確認できます。\n"
            "• ポップアップから監視のオン／オフ、相手の手の通知、解析深度（4〜22）、センチポーン単位のしきい値を自在に設定できます。\n\n"
            "プライバシー：\n"
            "• 解析は100%ブラウザ内で完結します。局面や棋譜データが外部サーバーへ送信されることはありません。"
        ),
    },
    "ko": {
        "messages": {
            "appName": "방금 블런더였나?",
            "appDesc": "로컬 Stockfish 엔진으로 실시간 체스 대국을 분석해 블런더 순간을 즉시 알려줍니다. 어떤 데이터도 브라우저 밖으로 나가지 않습니다.",
            "popupSubtitle": "로컬 Stockfish가 대국을 분석합니다. 외부로 전송되는 데이터는 없습니다.",
            "settingEnabled": "사용 중",
            "settingAnnounceOpponent": "상대방 실수도 알림",
            "settingEngineDepth": "엔진 탐색 깊이: $DEPTH$",
            "thresholdsLegend": "기준값 (센티폰)",
            "severityOk": "양호",
            "severityInaccuracy": "부정확한 수",
            "severityMistake": "실수",
            "severityBlunder": "블런더",
            "playerYou": "나",
            "playerOpponent": "상대",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "평가",
            "labelBestMove": "최선의 수",
            "toastBestMove": "최선의 수: $MOVE$",
        },
        "store_description": (
            "‘방금 블런더였나?’는 실시간 체스 보드를 지켜보다가 형세를 크게 잃는 수가 나오면 브라우저 내부에서 실행되는 로컬 Stockfish 엔진으로 즉시 알려줍니다.\n\n"
            "주요 기능:\n"
            "• Lichess, Chess.com, Chessable에서 내 기물 색과 보드 포지션을 자동으로 인식합니다.\n"
            "• 매 수마다 수를 둔 플레이어 관점으로 정규화된 로컬 Stockfish 평가를 계산합니다.\n"
            "• 부정확한 수(?!), 실수(?), 블런더(??)를 화면 모서리 알림으로 바로 표시하며, 평가 변화량과 놓친 최선의 수를 함께 보여줍니다.\n"
            "• 팝업 설정에서 활성화 전환, 상대방 수 알림, 엔진 탐색 깊이(4–22), 센티폰 기준값을 손쉽게 조절할 수 있습니다.\n\n"
            "개인정보 보호:\n"
            "• 100% 브라우저 내 로컬 분석으로 동작하며, 기보나 포지션 데이터가 외부로 전송되지 않습니다."
        ),
    },
    "zh_CN": {
        "messages": {
            "appName": "刚才走出败着了吗？",
            "appDesc": "使用本地 Stockfish 引擎实时监测你的国际象棋对局，走出败着时立即提醒。所有棋局数据均不会离开浏览器。",
            "popupSubtitle": "本地 Stockfish 实时分析棋局，任何数据都不会离开浏览器。",
            "settingEnabled": "已启用",
            "settingAnnounceOpponent": "提示对手失误",
            "settingEngineDepth": "引擎深度：$DEPTH$",
            "thresholdsLegend": "阈值（厘兵）",
            "severityOk": "正常",
            "severityInaccuracy": "不精确",
            "severityMistake": "失误",
            "severityBlunder": "败着",
            "playerYou": "你",
            "playerOpponent": "对手",
            "toastHeadline": "$PLAYER$：$JUDGMENT$",
            "labelEvaluation": "局面评估",
            "labelBestMove": "最佳着法",
            "toastBestMove": "最佳着法：$MOVE$",
        },
        "store_description": (
            "“刚才走出败着了吗？”会在你进行在线国际象棋对局时实时读取棋盘，一旦某一步棋导致局势大幅下滑，便通过浏览器内运行的本地 Stockfish 引擎即时发出提醒。\n\n"
            "核心功能：\n"
            "• 在 Lichess、Chess.com 和 Chessable 上自动识别执棋颜色与实时盘面。\n"
            "• 每一步棋后按行棋方视角计算本地 UCI 局面评估。\n"
            "• 屏幕角落即时提示不精确（?!）、失误（?）与败着（??），并展示局面评估变化及错过的最佳着法。\n"
            "• 弹窗设置支持开关监控、提示对手失误、调节引擎深度（4–22）以及自定义厘兵阈值。\n\n"
            "隐私保障：\n"
            "• 100% 本地浏览器内运算，不收集统计信息，没有任何盘面或着法数据离开你的设备。"
        ),
    },
    "zh_TW": {
        "messages": {
            "appName": "剛才走出敗著了嗎？",
            "appDesc": "透過本機 Stockfish 引擎即時監測你的西洋棋對局，出現敗著時立即提醒。任何對局資料都不會離開瀏覽器。",
            "popupSubtitle": "本機 Stockfish 即時分析對局，所有資料皆留在瀏覽器內。",
            "settingEnabled": "已啟用",
            "settingAnnounceOpponent": "提示對手失誤",
            "settingEngineDepth": "引擎深度：$DEPTH$",
            "thresholdsLegend": "門檻值（厘兵）",
            "severityOk": "正常",
            "severityInaccuracy": "不精確",
            "severityMistake": "失誤",
            "severityBlunder": "敗著",
            "playerYou": "你",
            "playerOpponent": "對手",
            "toastHeadline": "$PLAYER$：$JUDGMENT$",
            "labelEvaluation": "局面評估",
            "labelBestMove": "最佳著法",
            "toastBestMove": "最佳著法：$MOVE$",
        },
        "store_description": (
            "「剛才走出敗著了嗎？」會在你進行線上西洋棋即時對局時監看棋盤，一旦某一步棋讓局勢明顯惡化，便透過瀏覽器內執行的本機 Stockfish 引擎立即通知。\n\n"
            "主要特色：\n"
            "• 在 Lichess、Chess.com 與 Chessable 自動辨識執子顏色與棋盤局面。\n"
            "• 每步棋後依行棋方視角計算本機 UCI 局面評估。\n"
            "• 畫面角落即時顯示不精確（?!）、失誤（?）與敗著（??），同時列出局面評估差距與錯失的最佳著法。\n"
            "• 可於工具列彈出視窗快速切換啟用狀態、提示對手失誤、調整引擎深度（4–22）並自訂厘兵門檻值。\n\n"
            "隱私保護：\n"
            "• 100% 於本機瀏覽器內完成分析，任何棋譜或局面資料皆不會傳送至外部伺服器。"
        ),
    },
    "my": {
        "messages": {
            "appName": "အမှားကြီး ရွှေ့မိပြီလား?",
            "appDesc": "စက်တွင်း Stockfish ဖြင့် တိုက်ရိုက်စစ်တုရင်ပွဲကို စောင့်ကြည့်ပြီး အမှားကြီးရွှေ့မိချိန် ချက်ချင်းသတိပေးပါသည်။ ဒေတာအပြင်မထွက်ပါ။",
            "popupSubtitle": "စက်တွင်း Stockfish က ပွဲကိုစစ်ဆေးပေးပါသည်။ ဒေတာအပြင်မထွက်ပါ။",
            "settingEnabled": "ဖွင့်ထားသည်",
            "settingAnnounceOpponent": "ပြိုင်ဘက်၏အမှားများကိုပါ ပြသပါ",
            "settingEngineDepth": "အင်ဂျင်အနက်: $DEPTH$",
            "thresholdsLegend": "သတ်မှတ်ချက်များ (စင်တီပွန်)",
            "severityOk": "ကောင်းသည်",
            "severityInaccuracy": "မတိကျမှု",
            "severityMistake": "အမှား",
            "severityBlunder": "အမှားကြီး",
            "playerYou": "သင်",
            "playerOpponent": "ပြိုင်ဘက်",
            "toastHeadline": "$PLAYER$: $JUDGMENT$",
            "labelEvaluation": "အကဲဖြတ်ချက်",
            "labelBestMove": "အကောင်းဆုံးအကွက်",
            "toastBestMove": "အကောင်းဆုံးအကွက်: $MOVE$",
        },
        "store_description": (
            "အမှားကြီး ရွှေ့မိပြီလား? သည် သင်ကစားနေသော တိုက်ရိုက်စစ်တုရင်ခုံကို စောင့်ကြည့်ပြီး အကွက်တစ်ခုကြောင့် အခြေအနေ သိသိသာသာ ဆိုးရွားသွားသည့်အခါ ဘရောက်ဇာအတွင်း အလုပ်လုပ်သော စက်တွင်း Stockfish အင်ဂျင်ဖြင့် ချက်ချင်းအသိပေးပါသည်။\n\n"
            "အဓိကလုပ်ဆောင်ချက်များ-\n"
            "• Lichess၊ Chess.com နှင့် Chessable တို့တွင် သင်ကိုင်သောအရောင်နှင့် စစ်တုရင်ခုံအနေအထားကို အလိုအလျောက်ဖတ်ရှုပေးပါသည်။\n"
            "• အကွက်တိုင်းအပြီးတွင် ရွှေ့လိုက်သူ၏ရှုထောင့်မှ စက်တွင်း Stockfish အကဲဖြတ်ချက် ကို တွက်ချက်ပေးပါသည်။\n"
            "• မတိကျမှု (?!)၊ အမှား (?) နှင့် အမှားကြီး (??) တို့ကို အကဲဖြတ်ချက် အပြောင်းအလဲနှင့် အကောင်းဆုံးအကွက် အကြံပြုချက်တို့နှင့်အတူ မျက်နှာပြင်ထောင့်တွင် ချက်ချင်းပြသပေးပါသည်။\n"
            "• ဆက်တင်များတွင် စောင့်ကြည့်မှုဖွင့်/ပိတ်ခြင်း၊ ပြိုင်ဘက်၏အမှားများပြသခြင်း၊ အင်ဂျင်အနက် (4–22) နှင့် စင်တီပွန်သတ်မှတ်ချက်များကို စိတ်ကြိုက်ချိန်ညှိနိုင်ပါသည်။\n\n"
            "လုံခြုံရေးနှင့် ကိုယ်ရေးအချက်အလက်-\n"
            "• 100% ဘရောက်ဇာအတွင်း စက်တွင်းတွက်ချက်မှုသာဖြစ်ပါသည်။ မည်သည့်ကစားကွက် သို့မဟုတ် အချက်အလက်မှ သင့်စက်ပြင်ပသို့ မထွက်ခွာပါ။"
        ),
    },
}
