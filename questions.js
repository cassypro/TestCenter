// Test Questions Database
const questions = {
    "Neuro Care Test": [
        {
            id: 1,
            question: "I spend quality time with my family. / मी मा ा कुटुंबासोबत दजदार वेळ घालवतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 2,
            question: "When I am nervous, I can often hear my heartbeat. / जे ा मी िचंता असतो ते ा मला अनेकदा मा ा दयाचे ठोके ऐकू येतात",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 3,
            question: "I find it difficult to stop worrying. / मला काळजी करणे थांबवणे कठीण वाटते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 4,
            question: "With practice, I can be good and skilled in many areas. / सरावाने, मी अनेक े ांम े चांगला आिण कुशल होऊ शकतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 5,
            question: "I avoid talking about how I feel. / मी मला कसे वाटते याबल बोलणे टाळतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 6,
            question: "Life doesn't seem worth living. / आयु जग ासारखे वाटत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 7,
            question: "In school/coaching institute, I am encouraged to participate in extracurricular activities or group discussions. / शाळा/िशण सं े त, मला अ ास मेतर उप मांम े िकं वा गट चचम े भाग घे ास ो ािहत केले जाते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 8,
            question: "I am unable to meet my parent's expectations. / मी मा ा पालकां ा अपे ा पूण क शकत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 9,
            question: "I cannot balance academic and extracurricular activities together. / मी शै िणक आिण अ ास मेतर उप मांचा समतोल साधू शकत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 10,
            question: "I have faced humiliation in my school/coaching institute. / मा ा शाळेत/ िशण सं े त मला अपमानाचा सामना करावा लागला आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 11,
            question: "I have lost interest in my usual activities. / मा ा नेहमी ा कामांम े मला रस कमी झाला आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 12,
            question: "My teachers listen to me when I have something to say. / जे ा मला काही सांगायचे असते ते ा माझे िशक माझे ऐकतात",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 13,
            question: "I don't understand when something will upset me. / कधी काहीतरी मला अ  करेल हे मला समजत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 14,
            question: "I can't pay attention in class, even if I try. / मी य क नही वगात ल देऊ शकत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 15,
            question: "My friends are helpful. / माझे िम उपयु आहेत",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 16,
            question: "My weight impacts the way I feel about myself. / माझे वजन मा ा तःबल ा भावनांवर परणाम करते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 17,
            question: "I don't feel like doing anything. / मला काहीही करायला नको वाटत",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 18,
            question: "When angry, I experience physiological sensations (racing heart, clenched fists). / राग आ ावर मला शारीरक संवेदना ( दयाचे ठोके , मुठी आवळणे) जाणवतात",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 19,
            question: "My physical health stresses me out. / मा ा शारीरक आरो ामुळे मला ताण येतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 20,
            question: "I have disturbed sleep. / मला झोपेत अडथळा येतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 21,
            question: "In the past year, I have often thought of harming myself. / गे ा वषात, मी अनेकदा तःला इजा कर ाचा िवचार केला आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 22,
            question: "On most days, I don't feel like going back home. / बतेक िदवस मला घरी परत जायचे वाटत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 23,
            question: "My peers knowingly exclude me from conversations. / माझे िम जाणूनबुजून मला संभाषणातून वगळतात",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 24,
            question: "I am often bullied at school/coaching institute. / शाळेत/ िशण सं े त मला अनेकदा ास िदला जातो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 25,
            question: "I am liked by my peers. / मा ा सहका यांना / िममैि ण ींना मी आवडतो / आवडते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 26,
            question: "I seek support when needed. / गरज पड ास मी मदत मागतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 27,
            question: "I don't feel like going to school/coaching institute. / मला शाळेत/कोिचंग सं े त जायचं नाहीये",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 28,
            question: "I don't feel loved. / मला े म वाटत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 29,
            question: "I have seen one of my parents being physically aggressive towards the other. / मी मा ा एका पालकाला  दुस ् यावर शारीरक  ा आमक होताना पािहले आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 30,
            question: "I feel pressure to outperform others academically. / मला शै िणक  ा इतरांपे ा चांगले कामिगरी कर ाचे दबाव जाणवते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 31,
            question: "I have been treated differently because of my disability. / मा ा अपंग ामुळे मला वेग ा प तीने वागवले गेले आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 32,
            question: "I can solve most of my problems. / मी मा ा बतेक सम ा सोडवू शकतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 33,
            question: "I don't have any friends at school/coaching institute. / शाळेत/ िशण सं े त माझे कोणतेही िम नाहीत",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 34,
            question: "I often lash out at people. / मी अनेकदा लोकांवर िचडतो / िचडते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 35,
            question: "I can perform well in school/coaching institute, if I try. / मी य केला तर मी शाळेत/ िशण सं े त चांगले दशन क शकतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 36,
            question: "I am concerned that I have little to no control over how much I eat. / मी िकती खातो यावर माझे फारसे िनयं ण नाही याची मला काळजी वाटते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 37,
            question: "I have felt uncomfortable due to an adult's touch. / एखा ा ौढ  ा शामुळे मला अ  वाटले आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 38,
            question: "I am quick to cry. / मी पटकन रडायला लागतो / लागते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 39,
            question: "I am able to calm myself down when nervous/angry. / घाबरलेले/रागलेले असताना मी तःला शांत क शकते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 40,
            question: "I feel neglected at home. / घरी  दुल ् ि त अस ाचे मला वाटते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 41,
            question: "I am worried that something bad might happen. / मला काळजी वाटते की काहीतरी वाईट घडेल",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 42,
            question: "I forget everything before I sit for an exam. / परी े ला बस ापूव मी सवकाही िवसरतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 43,
            question: "I often get jealous of other people's possessions. / मला अनेकदा इतरां ा मालम े चा हेवा वाटतो",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 44,
            question: "My classmates spread rumors about me. / माझे वगिम मा ाबल अफवा पसरवतात",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 45,
            question: "Lately, I have been feeling more nervous or tensed. / अलीकडे, मला जा िचंता िकं वा तणाव वाटत आहे",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 46,
            question: "I do not feel comfortable in expressing my emotions in front of my family. / मला मा ा कुटुंबासमोर मा ा भावना  कर ास सौयी र वाटत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 47,
            question: "I find it difficult to stay still. / मला शांत राहणे कठीण जाते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 48,
            question: "I can't cope with my studies. / मला मा ा अ ासाचा सामना करता येत नाही",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 49,
            question: "I am afraid that an adult will physically harm me. / मला भीती वाटते की एखादा ौढ मला शारीरक इजा करेल",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 50,
            question: "My family say hurtful things to me. / माझे कुटुंब मला  दुखावणा ् या गो ी सांगते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 51,
            question: "I find myself at loss of words when talking about my feelings. / मा ा भावनांबल बोलताना मला श च िमळत नाहीत",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 52,
            question: "I am unclear about my feelings. / मला मा ा भावनांबल ता नसते",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        },
        {
            id: 53,
            question: "My peers often make fun of me. / माझे िम अनेकदा माझी चे ा करतात",
            options: [
                "A. Not true at all / अिजबात खरे नाही",
                "B. Rarely true / िचतच खरे",
                "C. Occasionally true / अधूनमधून खरे",
                "D. Usually true / सहसा खरे",
                "E. Mostly true / बतेक खरे"
            ],
            correctAnswer: null
        }
    ],
    "Iq Test": [
        {
            id: 1,
            question: "What is 15 + 27?",
            options: ["A. 32", "B. 42", "C. 52", "D. 62"],
            correctAnswer: 1
        },
        {
            id: 2,
            question: "If a triangle has angles 60°, 60°, and 60°, what type of triangle is it?",
            options: ["A. Right Triangle", "B. Equilateral Triangle", "C. Isosceles Triangle", "D. Scalene Triangle"],
            correctAnswer: 1
        }
    ],
    "Phase Test": [
        {
            id: 1,
            question: "Sample Question 1",
            options: ["A. Option 1", "B. Option 2", "C. Option 3", "D. Option 4"],
            correctAnswer: 0
        }
    ]
};

// Export for use in tests
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questions;
}
