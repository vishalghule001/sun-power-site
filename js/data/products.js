/* File: js/data/products.js */
// Product catalog. Add or edit products here.
DATA.categories = ["all", "solar", "pump", "electrical"];

DATA.products = [
    { id: "controller", image: "assets/images/solar-controller.jpeg", cat: "solar", icon: "🎛️",
      name: { en: "Solar Controller", hi: "सोलर कंट्रोलर", mr: "सोलर कंट्रोलर" },
      desc: { en: "Manages power from your panels and helps protect connected equipment.", hi: "पैनल से मिलने वाली बिजली को नियंत्रित करता है और उपकरणों की सुरक्षा में मदद करता है।", mr: "पॅनेलमधून येणारी वीज नियंत्रित करतो आणि उपकरणांच्या संरक्षणास मदत करतो." } },
    { id: "panel", cat: "solar", icon: "☀️",
      name: { en: "Solar Panel", hi: "सोलर पैनल", mr: "सोलर पॅनेल" },
      desc: { en: "Turns sunlight into electricity for farms, homes and businesses.", hi: "खेत, घर और व्यवसाय के लिए धूप से बिजली बनाता है।", mr: "शेती, घर आणि व्यवसायासाठी सूर्यप्रकाशापासून वीज तयार करते." } },
    { id: "pump", cat: "pump", icon: "💧",
      name: { en: "Solar Pump", hi: "सोलर पंप", mr: "सोलर पंप" },
      desc: { en: "Runs on solar power to lift water for irrigation.", hi: "सिंचाई के लिए सौर ऊर्जा से पानी खींचता है।", mr: "सिंचनासाठी सौरऊर्जेवर पाणी उपसतो." } },
    { id: "mc4", image: "assets/images/mc4-connector.jpeg", cat: "electrical", icon: "🔌",
      name: { en: "MC4 Connector", hi: "एमसी4 कनेक्टर", mr: "एमसी4 कनेक्टर" },
      desc: { en: "Connects solar panel cables firmly and safely.", hi: "सोलर पैनल के केबल को मजबूती और सुरक्षा से जोड़ता है।", mr: "सोलर पॅनेलच्या केबल घट्ट आणि सुरक्षितपणे जोडतो." } },
    { id: "vfd", image: "assets/images/vfd-drive.jpeg", cat: "pump", icon: "⚙️",
      name: { en: "VFD Drive", hi: "वीएफडी ड्राइव", mr: "व्हीएफडी ड्राइव्ह" },
      desc: { en: "Controls motor speed for smoother pump operation.", hi: "पंप को सुचारु चलाने के लिए मोटर की गति नियंत्रित करता है।", mr: "पंप सुरळीत चालण्यासाठी मोटरचा वेग नियंत्रित करतो." } },
    { id: "light", image: "assets/images/solar-street-light.jpeg", cat: "solar", icon: "💡",
      name: { en: "Solar Street Light", hi: "सोलर स्ट्रीट लाइट", mr: "सोलर पथदिवा" },
      desc: { en: "Lights roads, yards and farm paths using stored solar energy.", hi: "जमा सौर ऊर्जा से सड़क, आंगन और खेत के रास्ते रोशन करती है।", mr: "साठवलेल्या सौरऊर्जेवर रस्ते, अंगण आणि शेतातील वाटा उजळवतो." } },
    { id: "other", cat: "electrical", icon: "🧰",
      name: { en: "Other Electrical Products", hi: "अन्य इलेक्ट्रिकल उत्पाद", mr: "इतर इलेक्ट्रिकल उत्पादने" },
      desc: { en: "Ask us about wiring, fittings and other electrical needs.", hi: "वायरिंग, फिटिंग और अन्य बिजली के सामान के बारे में पूछें।", mr: "वायरिंग, फिटिंग आणि इतर विद्युत साहित्याबद्दल विचारा." } }
  ];

// Remove "phase" from a model if not applicable
DATA.vfdModels = [
    { id: "AC01", kw: "4.0", amps: "16", ac: "200–240", hz: "50/60", dc: "150–450", out: "0–599" },
    { id: "AC10", kw: "5.5", amps: "15", ac: "380–450", phase: 3, hz: "50/60", dc: "250–850", out: "0–599" },
    { id: "AC300", kw: "10", amps: "17 / 25", ac: "380–450", phase: 3, hz: "50/60", dc: "250–850", out: "0–599" }
  ];
