// Content of the "Healthy Home, Healthy Breathing" indoor air quality booklet.
// Rendered as the "Indoor Air Quality Materials" resource category.

export const iaqMaterials = {
  id: 'iaq-materials',
  title: 'Indoor Air Quality Materials',
  description:
    'These educational materials were developed by the Healthy Home Intervention Project research team at Clemson University as part of a Wellcome-funded research initiative examining the relationships between housing conditions, indoor air quality, and human health. The materials aim to help individuals and families better understand indoor air pollution and explore practical, affordable ways to support healthier home environments.',
  subcategories: [
    {
      id: 'iaq-intro',
      label: 'Introduction',
      blocks: [
        {
          p: `This booklet is designed to help individuals and families, particularly expectant parents and families with young children, better understand indoor air quality and its relationship to health. It covers four main topics: indoor air quality and common pollution sources, indoor air during pregnancy and early childhood, respiratory health and common asthma and allergy triggers, and moisture control and mold prevention.`,
        },
        {
          p: `Each chapter provides science-based information, practical and affordable action steps, and trusted educational resources to help families make informed decisions and create healthier home environments.`,
        },
        { h: 'How to use this booklet' },
        {
          p: `You can read the whole booklet or choose one part. The four chapters are:`,
        },
        {
          ol: [
            `Why Indoor Air Matters: where indoor air pollution comes from, how to make the air cleaner, and home safety.`,
            `Indoor Air in Pregnancy and Early Childhood: why clean air matters now, getting the baby’s room ready, lead, and staying cool.`,
            `Healthier Breathing: asthma, allergies, pests, dust, smoke, quitting smoking, and when to get help.`,
            `Keep Moisture from Becoming Mold: leaks, mold, safe cleanup, and getting repairs and help.`,
          ],
        },
        {
          p: `Each chapter explains why the topic matters, adds more detail in a small science box, suggests simple steps, and lists trusted places to learn more. You do not have to do everything. Start with one small step.`,
        },
      ],
    },
    {
      id: 'iaq-ch1',
      label: '1. Why Indoor Air Matters',
      blocks: [
        {
          p: `Indoor air is the air inside your home. You and your family breathe it all day and all night, so it matters for your health. Cooking, smoke, cleaning products, and damp places can make the air dirty, and dirty air can bother your lungs. Some pollution has a smell, but a lot of it does not, so a nice smell does not mean the air is clean. This chapter explains where indoor pollution comes from and gives simple steps to make the air cleaner.`,
        },
        { h: 'What is indoor air quality?' },
        {
          p: `Indoor air quality means how clean or polluted the air is inside your home. Three short names show up in this booklet: carbon dioxide (CO₂), a gas we breathe out; very small particles (PM2.5), which are much thinner than a hair; and VOCs, which stands for volatile organic compounds, a name for chemical gases that come from products like paint and cleaners.`,
        },
        {
          p: `Pollution can start inside your home, from cooking, smoke, and cleaning products. It can also come in from outside.`,
        },
        {
          p: `CO₂ is a clue about ventilation. We breathe out CO₂. It builds up when people are in a room with little fresh air. Ventilation means bringing in outdoor air and sending indoor air out.`,
        },
        {
          p: `PM2.5 means very small particles. Cooking, tobacco smoke, candles, incense, and wood burning can make PM2.5. Wildfire smoke and outdoor pollution can also bring it inside. These particles can travel deep into the lungs.`,
        },
        {
          p: `VOCs are chemical gases. They can come from paint, glue, cleaners, fragrances, and furniture. Different VOCs can affect health in different ways. Risk depends on the chemical, how much is in the air, and how long you breathe it.`,
        },
        { h: 'Three ways to make indoor air cleaner' },
        {
          ol: [
            `Stop or reduce pollution where it starts. This works best.`,
            `Bring in fresh air from outside when outdoor air is clean. See “Outdoor air and pregnancy” in Chapter 2 to check the air.`,
            `Use a filter. Filters can remove some particles. See “Air cleaners” below.`,
          ],
        },
        {
          p: `Keeping your home dry also helps. See Chapter 4.`,
        },
        {
          box: {
            title: 'The science in a small box',
            items: [
              `Different measurements answer different questions. These numbers are most useful if you have an air monitor. If you do not have one, you can skip this box.`,
              `CO₂ (carbon dioxide) is measured in parts per million (ppm). About 800 ppm is a useful guide for ventilation. A higher reading may mean that not enough fresh air is coming into the room. High CO₂ levels do not always cause symptoms, but poor ventilation and other indoor pollutants may contribute to headaches, dizziness, or tiredness.`,
              `PM2.5: tiny particles, smaller than 2.5 micrometers across, that reach deep into the lungs. PM2.5 is measured in micrograms per cubic meter (µg/m³), which is the weight of particles in a cubic meter of air. The World Health Organization (WHO, 2021) recommends a 24-hour average of 15 µg/m³ as a health-based guideline. Lower exposure is generally better. These particles can cause coughing, make asthma worse, and harm the lungs and heart over time. A short spike while cooking is different from high levels all day long.`,
              `VOCs (volatile organic compounds): chemical gases from products and materials. Some VOCs can irritate the eyes and throat or cause headaches and nausea. Some chemicals can cause more serious harm with enough exposure. The risk depends on which chemical it is, how much is in the air, and how long you breathe it.`,
              `Home air monitors can give clues, but they are not always exact. Use them along with what you know about your home.`,
            ],
          },
        },
        { h: 'Air cleaners' },
        {
          p: `An air cleaner, also called an air purifier, pulls air through a filter and takes some tiny particles out of the room, such as smoke and dust. Many use a HEPA filter. HEPA stands for high-efficiency particulate air. It is a special filter that traps very small particles. An air cleaner does not remove CO₂ or most gases, so it works best along with the other steps in this chapter.`,
        },
        {
          checks: [
            `Choose one made for the size of your room and change the filter when the label says to.`,
            `Do not buy a machine that makes ozone. Ozone can irritate the lungs.`,
          ],
        },
        {
          p: `Cannot buy one? A low-cost DIY air cleaner may help reduce particles. Follow EPA safety instructions, use a safety-certified box fan made in 2012 or later, and supervise children around the fan. See https://www.epa.gov/emergencies-iaq/diy-air-cleaners.`,
        },
        { h: 'Cooking' },
        {
          p: `Electric and gas stoves both make tiny particles. Gas stoves also make gases, including nitrogen dioxide and carbon monoxide. A kitchen fan that sends air outside helps the most. If you rent and cannot change the stove, using a fan and opening a window can still help.`,
        },
        { h: 'Cleaning' },
        {
          p: `Soap or detergent and water work for many surfaces. Use disinfectant when someone is sick or has a weak immune system (the body’s defense against germs). Sprays and scented products can bother the airways. Use simple products and bring in fresh air when you clean.`,
        },
        { h: 'Smoke-free home and car' },
        {
          p: `Keep the home and car smoke-free and vape-free. Ask visitors and caregivers to follow this rule. An open window or air cleaner does not remove all smoke exposure.`,
        },
        { h: 'Action Steps' },
        {
          checks: [
            `Notice one source of pollution, such as smoke, scented spray, or cooking fumes.`,
            `Use fans that send air outdoors. Open windows only when outdoor air is clean.`,
            `If you use an air cleaner, see “Air cleaners” above.`,
          ],
        },
        { sub: 'While cooking' },
        {
          checks: [
            `Turn on the range hood or kitchen fan before you start cooking. Leave it on for 10 to 20 minutes after you finish.`,
            `If there is no working hood, open a window when outdoor air is clean.`,
            `Use back burners when practical.`,
            `Lower the heat if food starts to smoke.`,
          ],
        },
        { sub: 'While cleaning' },
        {
          checks: [
            `Choose products without fragrance.`,
            `Use a cloth or sponge instead of a spray when possible.`,
            `Open a window or use an exhaust fan when a product has a strong smell.`,
            `Never mix cleaning products. Bleach mixed with other products can make dangerous gases.`,
            `Follow the label. Keep products away from children.`,
            `If a product makes you cough, wheeze, or feel dizzy, stop and get fresh air.`,
          ],
        },
        { p: `Choose one daily habit.` },
        { h: 'Home safety: carbon monoxide, radon, and power outages' },
        {
          p: `Carbon monoxide (CO) is not the same as CO₂. CO is a dangerous gas that can kill. You cannot see or smell it. Keep CO alarms working. If an alarm sounds, leave, get fresh air, call 911, and stay out until officials say it is safe. Do not leave a car running in a garage that is attached to your home. Never use a stove or oven to heat the home.`,
        },
        {
          p: `Radon is a gas that comes from the ground and can get into homes. You cannot see or smell it. Over many years, high radon can raise the risk of lung cancer. A test kit is the only way to know if your home has it. Tennessee offers free test kits. Call the Tennessee Radon Program at 1-800-232-1139, or order one at radon.tn.gov. Follow the kit instructions, test for 3 to 5 days, and return it promptly using the prepaid postage. You can also buy a kit at a home improvement store. More ways to get a kit: www.epa.gov/radon/how-do-i-get-radon-test-kit-are-they-free.`,
        },
        {
          p: `Heating and power outages. When it is very cold or the power goes out, people sometimes use things that are not safe indoors. A few rules can protect your family.`,
        },
        { sub: 'Space heaters' },
        {
          checks: [
            `Keep a heater at least 3 feet from beds, curtains, and furniture.`,
            `Turn it off when you leave the room or go to sleep. Never leave it on near a sleeping person.`,
            `Plug it straight into the wall, not into an extension cord. Keep children and pets away.`,
          ],
        },
        { sub: 'Generators and gas or charcoal burners' },
        {
          checks: [
            `A generator makes carbon monoxide (CO), a gas you cannot see or smell. Use it only outside, at least 20 feet from the home, with exhaust pointed away from doors, windows, and vents. Never use one in a garage, basement, or shed, even with the door open.`,
            `Never use a grill, camp stove, or gas burner for heat inside.`,
            `Keep working CO alarms on every level and outside sleeping areas, with battery backup as appropriate. If an alarm goes off, get outside and call 911.`,
          ],
        },
        { sub: 'After a flood or storm' },
        {
          checks: [
            `If anything stayed wet for more than 2 days, mold may grow. Dry things fast, and throw away what cannot be dried. See Chapter 4 for safe mold cleanup. Keep pregnant women and small children out of the area.`,
            `Never touch power lines. Do not use electric tools or turn power on or off while standing in water.`,
          ],
        },
        {
          links: {
            title: 'When in Doubt, Check It Out',
            items: [
              {
                title: 'U.S. Environmental Protection Agency (EPA): Care for Your Air',
                url: 'https://www.epa.gov/indoor-air-quality-iaq/care-your-air-guide-indoor-air-quality',
              },
              {
                title: 'EPA: Guide to Air Cleaners in the Home',
                url: 'https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home',
              },
              {
                title: 'AirNow: Local outdoor air-quality conditions',
                url: 'https://www.airnow.gov/',
              },
              {
                title: 'CDC/NIOSH ventilation FAQs and ASHRAE Position Document on Indoor Carbon Dioxide',
                url: 'https://www.cdc.gov/niosh/ventilation/faq/',
              },
              {
                title: 'PIRG (Public Interest Research Group): Gas Stove Air Pollution for Renters',
                url: 'https://pirg.org/maryland/articles/how-to-deal-with-gas-stove-air-pollution-when-youre-a-renter/',
                description:
                  'Tips for renters on using a gas stove safely. This source comes from a consumer advocacy group.',
              },
              {
                title: 'EPA: What Is Indoor Air Quality? (July 2025)',
                url: 'https://www.epa.gov/indoor-air-quality-iaq/factsheet-what-indoor-air-quality',
                description:
                  'This short fact sheet explains three steps: reduce pollution sources, bring in clean outdoor air, and use filters. Spanish and other translations are available.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'iaq-ch2',
      label: '2. Pregnancy & Early Childhood',
      blocks: [
        {
          p: `A baby starts growing long before the first breath. The air in your home is part of the world your baby grows in. This chapter shows why clean air matters so much now. It also gives gentle steps for the outdoor air, the baby’s room, lead, and hot days. Small steps are enough, and you do not need a perfect home.`,
        },
        { h: 'Why clean air matters now' },
        {
          p: `During pregnancy, smoke and gases from burning fuel may harm the pregnant person and the baby. Pregnancy changes your breathing and blood flow, so you may be more sensitive to pollution. How much risk there is depends on what you breathed, how much, and for how long. If you are worried, tell your prenatal care provider what happened and how you feel.`,
        },
        {
          p: `Babies and young children breathe more air for their size than adults. Their lungs and other organs are still growing. They also spend time near the floor, where dust can collect. Clean air can help protect their growing lungs.`,
        },
        { h: 'Outdoor air and pregnancy' },
        {
          p: `Traffic, factories, and wildfire smoke can make outdoor air unhealthy. Studies have linked dirty air to problems in pregnancy, such as miscarriage, stillbirth, high blood pressure, diabetes, early birth, and small birth size. This does not mean it will happen to you. The risk is different for everyone. It depends on the type of pollution, how much is in the air, and how long a person breathes it.`,
        },
        {
          p: `Check the Air Quality Index (AQI) at AirNow.gov. The AQI tells you how clean or dirty the outdoor air is. A higher number means dirtier air. Open windows only when outdoor air is clean and the weather is safe.`,
        },
        {
          list: [
            `AQI 101–150: People sensitive to air pollution should reduce long or strenuous outdoor activities.`,
            `AQI 151–200: Reduce long or strenuous outdoor activities, especially if you are sensitive to air pollution. A well-fitting N95 may reduce smoke particle exposure, but it does not protect against gases.`,
            `AQI 201 or higher: Limit outdoor activities and follow local health guidance. During smoke events, keep windows closed if you can, stay safely cool, and use filtration if available.`,
          ],
        },
        { h: 'Lead: protect your child' },
        {
          p: `Lead is a metal that can harm a child’s growing brain and body, even in small amounts. Most children with lead in their blood look and act healthy, so a blood test is the only way to know. Homes built before 1978 may have lead paint. Old paint turns into dust as it cracks, peels, or rubs on windows and doors. Children breathe the dust, or get it on their hands and then put their hands in their mouths.`,
        },
        { h: 'A cozy, fresh room for your baby' },
        {
          p: `Getting ready for your baby is one of the sweetest parts of waiting. A fresh coat of paint, a new crib, or a soft rug can make the room feel like home. New things can also give off fumes for a while. These fumes are called VOCs. A few gentle steps help keep the air fresh for your little one. You do not need anything fancy. Your love and a fresh, clean room are what matter most.`,
        },
        { h: 'Staying cool without air conditioning' },
        {
          p: `Pregnancy and young age both make it harder for the body to stay cool. Hot days can be risky if you cannot afford air conditioning, but there are simple ways to stay safe.`,
        },
        {
          box: {
            title: 'The science in a small box',
            items: [
              {
                label: 'Why babies are affected more',
                text: `Babies and young children breathe more air for their size than adults do. Their lungs and brains are still growing, so smoke, fumes, and dust can matter more.`,
              },
              {
                label: 'Lead',
                text: `In pregnancy, lead can pass to the unborn baby. Children younger than 6 are the most at risk. No level of lead in the blood is known to be safe. A blood test is how doctors find out.`,
              },
              {
                label: 'Heat',
                text: `Pregnancy makes it harder for the body to stay cool, because the body works harder to cool both the mother and the baby. Children have a smaller body compared with their skin area, which makes them more sensitive to heat.`,
              },
              {
                label: 'Fumes from paint and new things',
                text: `Painting can raise the level of VOCs (chemical gases) in the air for a few days. It is best to paint well before the baby arrives. The fumes fade over time, which is why airing out the room helps.`,
              },
            ],
          },
        },
        { h: 'Action Steps' },
        { sub: 'For the baby’s room' },
        {
          checks: [
            `Ask a partner, friend, or relative who is not pregnant to do the painting. You can pick the color and rest.`,
            `Choose paint labeled “low-VOC,” “zero-VOC,” or “water-based.”`,
            `Open the windows or turn on a fan while painting, and for a few days after.`,
            `Start early if you can. A few weeks before the baby comes gives the room time to air out.`,
            `Let a new mattress, crib, or rug air out for a few days in a room with open windows, or outside, before baby sleeps there.`,
            `Look for solid wood furniture, or things labeled “low-VOC.” A used crib may be an affordable option if it meets current federal safety standards, has not been recalled, and has no missing or broken parts. Check www.cpsc.gov before use.`,
          ],
        },
        { sub: 'To protect your child from lead' },
        {
          checks: [
            `Wet-wipe windowsills and floors every week. Do not dry sweep.`,
            `Wash children’s hands before they eat and before naps. Wash toys and pacifiers often.`,
            `Do not scrape, sand, or burn old paint. If paint is peeling, tell your landlord in writing and keep a copy.`,
            `Take your shoes off at the door. This keeps dirt and dust out of the home.`,
            `Ask your child’s doctor about a blood lead test. Children on Medicaid must be tested at 12 and 24 months. If your child lives in an older home, ask their doctor whether testing is recommended.`,
            `If you are pregnant and live in an older home, tell your prenatal care provider.`,
            `Ask your doctor about foods with iron and calcium. They help protect the body.`,
          ],
        },
        {
          p: `To learn more, call the National Lead Information Center at 1-800-424-LEAD (5323).`,
        },
        { sub: 'To stay cool' },
        {
          checks: [
            `Drink water often, even if you are not thirsty.`,
            `Take a cool shower, or use a cool, damp cloth on your neck, wrists, and face.`,
            `Keep curtains closed during daytime. Use a fan only if the room is cooler than 90°F. Above that, a fan can make you hotter.`,
            `Spend a few hours in a cool place, such as a library, a mall, or a cooling center. Dial 2-1-1 to find one.`,
            `Never leave a child or pet in a parked car, even for a minute.`,
            `Heavy sweating or cramps can be signs of heat illness. Move to a cool place and seek help. Call 911 immediately for confusion, loss of consciousness, or other signs of heat stroke. If you are pregnant and cannot cool down, contact your health care provider promptly.`,
            `For help paying heating or cooling bills, see “Help with energy bills” in Chapter 4.`,
          ],
        },
        { p: `Choose one step you can do today.` },
        {
          links: {
            title: 'When in Doubt, Check It Out',
            items: [
              {
                title: 'Columbia Center for Children’s Environmental Health: Air Quality and Pregnancy',
                url: 'https://www.publichealth.columbia.edu/research/columbia-center-childrens-environmental-health/center-health-education-materials',
                description:
                  'English and Spanish fact sheets. The center also has clean-air and pest-control materials in English, Spanish, and Mandarin.',
              },
              {
                title: 'Western States Pediatric Environmental Health Specialty Unit: Prescriptions for Prevention',
                url: 'https://wspehsu.ucsf.edu/curriculum-tools/prescriptions-for-prevention/',
                description:
                  'Simple pregnancy and chemical-exposure sheets in English and Spanish.',
              },
              {
                title: 'MotherToBaby: Carbon Monoxide and Pregnancy',
                url: 'https://mothertobaby.org/fact-sheets/carbon-monoxide-pregnancy/',
                description:
                  'Information about carbon monoxide during pregnancy and questions to ask a health care provider.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'iaq-ch3',
      label: '3. Healthier Breathing',
      blocks: [
        {
          p: `Clean air helps everyone breathe easier, and it matters most for babies, young children, and people with asthma. Things we do every day, like cooking, cleaning, and smoking, can put tiny particles and fumes in the air. Dust, pests, pets, mold, and strong smells can also make breathing harder. You do not have to fix everything at once. This chapter helps you notice what bothers your family’s breathing, make small changes, and know when to call a health care provider.`,
        },
        { h: 'Asthma and allergies in young children' },
        {
          p: `Asthma makes the breathing tubes in the lungs swell and narrow. This makes breathing harder. Triggers differ from child to child. Reducing triggers can help, but it does not replace asthma medicine.`,
        },
        {
          p: `An irritant can bother the eyes or breathing tubes without causing an allergy. Smoke and some chemical fumes are irritants. An allergen can cause an allergy in someone who is sensitive to it. Dust mites and tiny flakes from pets are examples.`,
        },
        {
          p: `Mold, pests, dust mites, pet flakes, smoke, and chemical fumes can trigger symptoms. A smell or a short exposure does not always cause harm.`,
        },
        {
          p: `During pregnancy, asthma care and reducing exposures are both important. Do not stop or change asthma medicine without medical advice.`,
        },
        {
          box: {
            title: 'The science in a small box',
            items: [
              {
                label: 'Triggers',
                text: `A trigger is something that can start or worsen asthma symptoms. Triggers are different for each child.`,
              },
              {
                label: 'Pests',
                text: `Cockroach droppings, skin, and dust, and mouse hair and waste, can trigger asthma. Bug sprays and bug bombs can also irritate the lungs.`,
              },
              {
                label: 'Dust mites',
                text: `Dust mites are too small to see. Their bodies and waste cause allergic reactions and asthma. They like damp air, so keeping indoor humidity below 50% helps.`,
              },
              {
                label: 'Quitting smoking',
                text: `The Tennessee Tobacco QuitLine is free. Pregnant women in Hamilton County can ask the health department about the G.I.F.T.S. program and available incentives.`,
              },
            ],
          },
        },
        { h: 'Pests: keep roaches and mice out safely' },
        {
          p: `Roaches and mice leave behind droppings, skin, and dust. Breathing this dust can set off asthma, especially in children. The safest way to deal with pests is to take away their food, water, and ways in.`,
        },
        {
          p: `Please do not use “bug bombs” (also called total release foggers). They often do not reach bugs hiding in cracks. The spray can irritate lungs and trigger asthma. The fumes can also catch fire.`,
        },
        {
          checks: [
            `Keep food in containers with tight lids, and keep pet food covered. Do not leave food out overnight.`,
            `Wash dishes and wipe crumbs and spills every day.`,
            `Use a trash can with a lid. Take trash out often.`,
            `Fix drips and leaks. Pests need water.`,
            `Seal gaps. Roaches fit through cracks as thin as 1/8 inch. Mice fit through holes about 1/4 inch wide. Fill cracks with caulk. Stuff holes around pipes with steel wool or copper mesh.`,
            `Use gel baits or traps instead of sprays. Place them where children and pets cannot reach.`,
          ],
        },
        {
          p: `If pests keep coming back, ask your landlord to treat the whole building. Renters often cannot solve this alone. See “Asking for repairs and getting help” in Chapter 4.`,
        },
        {
          p: `If someone has swallowed pest poison or feels sick after spraying, call Poison Control right away at 1-800-222-1222. For questions about pest products, call the National Pesticide Information Center at 1-800-858-7378.`,
        },
        { h: 'Dust, bedding, pets, and carpet' },
        {
          p: `Dust mites are tiny bugs too small to see. They live in beds, pillows, couches, stuffed toys, and carpet. They are a common cause of asthma and allergies. Pet hair and skin flakes can cause the same trouble.`,
        },
        {
          checks: [
            `Wash sheets and blankets every week and follow the fabric care instructions. Use an appropriate dryer setting when possible. Do not raise your household water heater temperature above safe levels just to control dust mites.`,
            `Cover the mattress and pillows in zippered “allergy” covers if you can.`,
            `Choose stuffed toys you can wash. Wash them in hot water. Or put them in the freezer overnight. Keep them off the bed.`,
            `Damp-clean and vacuum every week, as described in Chapter 1. Do it when the person with asthma is not in the room.`,
            `Dust mites like damp air. See Chapter 4 for keeping humidity down.`,
            `Carpet holds dust. Bare floors are easier to keep clean. Washable rugs are better than wall-to-wall carpet.`,
            `Keep pets out of the bedroom and off beds and couches. Keep food out of the bedroom too, so pests stay away.`,
          ],
        },
        { h: 'Action Steps' },
        { sub: 'For your family’s triggers' },
        {
          checks: [
            `Notice when coughing or wheezing happens. Does it happen around smoke, dust, pets, pests, or damp areas?`,
            `Pick one step from the pest or dust sections above to try this week.`,
            `Write down repeated cough or wheeze. Share this with a health care provider.`,
            `If your child has asthma, ask for a written asthma action plan.`,
          ],
        },
        { sub: 'For a smoke- and vape-free home and car' },
        {
          checks: [
            `Ask household members, visitors, and caregivers to smoke or vape outside, away from doors, windows, and places where air comes into the home.`,
            `Keep cigarettes, vapes, and ashtrays away from children.`,
            `Make a plan for places where smoke or vapor may be present, such as a relative’s home or car.`,
          ],
        },
        { h: 'Help quitting smoking' },
        {
          p: `Quitting is one of the best gifts you can give your baby. It is hard, and many people try more than once. You do not have to do it alone, and the help is free.`,
        },
        {
          checks: [
            `Call the Tennessee Tobacco QuitLine at 1-800-QUIT-NOW (1-800-784-8669) or visit https://tnquitline.org/. It is free, in English and Spanish. A trained coach will help you make a plan. Visit www.tnquitline.org for telephone, online, and text-based support.`,
            `If you are pregnant, ask the Hamilton County Health Department about G.I.F.T.S. Eligible participants may receive vouchers for diapers or baby wipes. Call 423-209-8088 for enrollment and current benefits.`,
            `Visit www.smokefree.gov for tips, texts, and online tools.`,
            `Ask your prenatal care provider what is safe to use during pregnancy. Do not start any quit product without asking first.`,
            `If someone else in the home smokes, they can call too. A smoke-free home and car are also important (see Chapter 1).`,
          ],
        },
        { p: `Slips happen. If you smoke again, you can start over. Just call again.` },
        { h: 'When to get help' },
        {
          p: `Call a health care provider about repeated coughing or wheezing, a cough that does not go away, or symptoms that disturb sleep, feeding, or play.`,
        },
        {
          p: `Call 911 for severe trouble breathing, blue or gray lips or face, pauses in breathing, or difficulty waking. A baby whose skin pulls in around the ribs when breathing, or who cannot feed because of breathing trouble, needs help right away.`,
        },
        {
          links: {
            title: 'When in Doubt, Check It Out',
            items: [
              {
                title: 'American Academy of Pediatrics: Indoor Air Pollution and Children’s Health',
                url: 'https://www.healthychildren.org/English/safety-prevention/at-home/Pages/indoor-air-pollution-and-childrens-health-clearing-the-air-for-healthier-breathing-at-home.aspx',
              },
              {
                title: 'Centers for Disease Control and Prevention (CDC): Smoke and Reproductive Health',
                url: 'https://www.cdc.gov/niosh/reproductive-health/prevention/smoke.html',
              },
              {
                title: 'Tennessee Department of Health: Tennessee Tobacco QuitLine',
                url: 'https://www.tn.gov/health/health-program-areas/fhw/tennessee-tobacco-program/tennessee-tobacco-quitline.html',
              },
              {
                title: 'Tennessee Department of Health: Growing Inside Free of Tobacco and Smoking (GIFTS)',
                url: 'https://www.tn.gov/health/gifts.html',
                description:
                  'Support for pregnant women and families who want to quit smoking.',
              },
              {
                title: 'Moms Clean Air Force: How Air Pollution Harms Pregnancy',
                url: 'https://www.momscleanairforce.org/?p=73537',
                description:
                  'Plain-language information in English and Spanish. From an advocacy group.',
              },
              {
                title: 'MotherToBaby: Cigarette Smoking and Asthma in Pregnancy',
                url: 'https://mothertobaby.org/fact-sheets/cigarette-smoking-pregnancy/',
                description:
                  'Information about these exposures and questions to ask a health care provider.',
              },
              {
                title: 'MotherToBaby: Asthma and Pregnancy',
                url: 'https://mothertobaby.org/fact-sheets/asthma-and-pregnancy/',
                description:
                  'Information about these exposures and questions to ask a health care provider.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'iaq-ch4',
      label: '4. Moisture & Mold',
      blocks: [
        {
          p: `Mold grows wherever things stay wet. A drip under the sink, water on a window, or a stain on the ceiling can be a sign of too much moisture. Mold can make people cough and wheeze, and it can make asthma and allergies worse, so it is best to stop it early. The good news is that keeping things dry stops most mold before it starts. This chapter shows you how to find moisture, prevent mold, and get help when a problem is too big to handle safely.`,
        },
        {
          p: `Mold may look fuzzy or spotted. You may also notice a musty smell. Color does not tell you how dangerous mold is.`,
        },
        {
          p: `If you see or smell mold, fix the water problem first. Then clean the mold safely. A dehumidifier can lower moisture in the air, but it cannot fix a leak.`,
        },
        {
          box: {
            title: 'The science in a small box',
            items: [
              `Mold spreads through tiny spores you cannot see. They grow when they land on damp things, so keeping things dry is the key.`,
              `Relative humidity is how much water is in the air compared with the most the air could hold at that temperature. The U.S. Environmental Protection Agency (EPA) recommends keeping indoor humidity below 60%, ideally around 30% to 50%.`,
              `Dry water-damaged materials within 24 to 48 hours when possible.`,
            ],
          },
        },
        { h: 'Action Steps' },
        { sub: 'To help prevent mold' },
        {
          checks: [
            `Look under a sink or around a window for dampness, stains, or leaks.`,
            `Use the bathroom fan when you shower and the kitchen fan when you cook, if they send air outdoors. If not, open a window when it is safe.`,
            `Wipe up spills. Hang wet towels and dry wet items.`,
            `In cold weather, wipe water off windows each morning.`,
            `Dry laundry outdoors, or in a dryer that vents outside, when you can. Drying clothes inside adds water to the air.`,
            `Leave a small gap between furniture and outside walls so air can move.`,
            `If you have a humidity gauge, try to keep indoor humidity below 60%.`,
          ],
        },
        { h: 'If you find a small patch, less than about 10 square feet' },
        {
          p: `A healthy adult can often clean a small area by following guidance from the U.S. Environmental Protection Agency (EPA).`,
        },
        {
          checks: [
            `Keep children away. If you are pregnant, have asthma, have strong allergies, or have a weak immune system, ask someone else to clean it.`,
            `Wear gloves, goggles, and a well-fitting N95 respirator, a tight-fitting mask that filters very small particles.`,
            `On a hard surface, scrub with detergent and water. Dry it fully.`,
            `Materials that soak up water, such as carpet or drywall (the board inside walls), may need to be removed if they have mold.`,
            `Do not paint or caulk over mold.`,
            `Do not mix bleach with other cleaners.`,
          ],
        },
        { h: 'If you rent' },
        {
          p: `Tell your landlord or housing manager about leaks and mold. Take dated photos. Ask for repairs in writing. Keep copies of your messages. If the problem continues, contact your local health department or housing office.`,
        },
        { h: 'Get help with bigger problems' },
        {
          p: `Ask for professional help if mold covers more than about 10 square feet, keeps coming back, follows major water damage, may be inside a wall, or may be in a heating or cooling system. If sewage (waste water from toilets and drains) has backed up, call a trained worker.`,
        },
        {
          p: `Stay away from cleanup and repair areas during major repairs or flood cleanup, especially if you are pregnant or have asthma. If breathing symptoms start or get worse, call a health care provider.`,
        },
        { h: 'Asking for repairs and getting help' },
        {
          p: `Some problems need help. A landlord, housing office, local program, or trained worker may be able to help. Leaks, mold, pests, and broken fans are not your fault, and you do not have to fix them alone. You have the right to a safe, healthy home. This section is general information about Tennessee. It is not legal advice. Laws can be different in other states.`,
        },
        {
          checks: [
            `Tennessee law requires landlords to maintain rental homes in a habitable condition, subject to applicable legal requirements. Report problems in writing, keep the receipt and a copy. If the problem continues, contact legal aid to learn about your rights and options.`,
            `Keep paying your rent on time. Talk to legal aid before you hold back rent, or fix things yourself and take the cost out of the rent. This can put you at risk of eviction.`,
            `Call HELP4TN at 1-844-435-7486 for legal information and referrals. In Hamilton County, contact Legal Aid of East Tennessee in Chattanooga at 423-756-4013 or 1-800-572-7457. Legal assistance depends on eligibility and availability. Call right away if you receive court papers.`,
          ],
        },
        { h: 'Help with energy bills and a more comfortable home' },
        {
          checks: [
            `Weatherization seals leaks, adds insulation, and can lower your bills. In Tennessee, you apply through the Tennessee Housing Development Agency (THDA), which works with local agencies in all 95 counties. If you rent, your landlord must agree first. Call THDA at 615-815-2200 for eligibility and available services.`,
            `LIHEAP (the Low Income Home Energy Assistance Program) helps pay heating or cooling bills. Renters can qualify. In Hamilton County, call the Office of Family Empowerment at 423-643-6434. Assistance depends on eligibility and available funding.`,
            `Erlanger Nurse-Family Partnership offers free nurse home visits to eligible first-time mothers in Hamilton County who are WIC-eligible and less than 28 weeks pregnant at enrollment. Call 423-218-6101 for enrollment and available services. Ask your prenatal care provider about other home-visit programs.`,
          ],
        },
        {
          links: {
            title: 'When in Doubt, Check It Out',
            items: [
              {
                title: 'U.S. Environmental Protection Agency (EPA): A Brief Guide to Mold, Moisture, and Your Home',
                url: 'https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home',
              },
              {
                title: 'EPA: Mold Cleanup in Your Home',
                url: 'https://www.epa.gov/mold/mold-cleanup-your-home',
              },
              {
                title: 'Centers for Disease Control and Prevention (CDC): Mold and Health',
                url: 'https://www.cdc.gov/mold-health/about/index.html',
              },
            ],
          },
        },
        { h: 'One Last Reminder' },
        {
          p: `You deserve a safe, healthy home. Ask your prenatal care provider, pediatrician, landlord, local health department, or housing agency for help with breathing problems, leaks, mold, or unsafe conditions.`,
        },
      ],
    },
  ],
}
