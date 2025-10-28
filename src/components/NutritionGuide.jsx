import React from 'react';
import { ArrowLeft, CheckCircle, XCircle, Clock, Utensils, Heart, AlertTriangle, Sparkles } from 'lucide-react';

export default function NutritionGuide({ user, onUpdateUser, onNavigate }) {

  const getConstitutionBase = () => {
    if (!user.constitution) return 'Balanced';
    return user.constitution.split('-')[0];
  };

  const nutritionPlans = {
    Vata: {
      title: 'Vata-Pacifying Nutrition',
      emoji: '🌪️',
      color: 'from-blue-500 to-cyan-500',
      description: 'Warm, moist, grounding foods to balance air and space elements',
      principles: [
        'Favor warm, cooked foods over raw',
        'Include healthy fats like ghee and olive oil',
        'Eat at regular times to establish routine',
        'Choose sweet, sour, and salty tastes',
        'Avoid cold, dry, and bitter foods'
      ],
      foods: {
        beneficial: [
          'Warm soups and stews',
          'Cooked grains (rice, quinoa, oats)',
          'Root vegetables (sweet potato, carrots)',
          'Healthy fats (ghee, olive oil, avocado)',
          'Warm dairy (milk, yogurt)',
          'Sweet fruits (bananas, mangoes, dates)',
          'Nuts and seeds (almonds, sesame)',
          'Warm spices (ginger, cinnamon, cardamom)'
        ],
        avoid: [
          'Raw vegetables and salads',
          'Cold foods and drinks',
          'Dry foods (crackers, popcorn)',
          'Bitter vegetables (kale, arugula)',
          'Excessive caffeine',
          'Frozen foods',
          'Carbonated drinks',
          'Excessive raw fruits'
        ]
      },
      mealTiming: {
        breakfast: '7:00-8:00 AM - Warm, nourishing meal',
        lunch: '12:00-1:00 PM - Main meal of the day',
        dinner: '6:00-7:00 PM - Light, warm meal',
        snacks: 'Warm herbal teas, nuts, cooked fruits'
      },
      sampleMeals: {
        breakfast: [
          'Warm oatmeal with ghee and dates',
          'Scrambled eggs with cooked vegetables',
          'Warm milk with honey and spices'
        ],
        lunch: [
          'Rice with dal and cooked vegetables',
          'Quinoa bowl with roasted root vegetables',
          'Warm soup with whole grain bread'
        ],
        dinner: [
          'Light soup with cooked grains',
          'Steamed vegetables with rice',
          'Warm herbal tea with nuts'
        ]
      }
    },
    Pitta: {
      title: 'Pitta-Pacifying Nutrition',
      emoji: '🔥',
      color: 'from-orange-500 to-red-500',
      description: 'Cooling, hydrating foods to balance fire and water elements',
      principles: [
        'Favor cooling, sweet, and bitter foods',
        'Include plenty of fresh vegetables',
        'Eat at regular times to maintain balance',
        'Choose sweet, bitter, and astringent tastes',
        'Avoid hot, spicy, and sour foods'
      ],
      foods: {
        beneficial: [
          'Fresh vegetables and salads',
          'Cooling fruits (cucumber, melons)',
          'Sweet fruits (grapes, pears, sweet berries)',
          'Cooling herbs (mint, cilantro, dill)',
          'Coconut and coconut water',
          'Fresh dairy (milk, yogurt)',
          'Whole grains (rice, barley, wheat)',
          'Cooling spices (fennel, coriander)'
        ],
        avoid: [
          'Hot, spicy foods',
          'Sour foods (vinegar, citrus)',
          'Excessive salt',
          'Fried and oily foods',
          'Alcohol and caffeine',
          'Hot spices (chili, black pepper)',
          'Fermented foods',
          'Excessive meat'
        ]
      },
      mealTiming: {
        breakfast: '7:00-8:00 AM - Light, cooling meal',
        lunch: '12:00-1:00 PM - Main meal with fresh foods',
        dinner: '6:00-7:00 PM - Light, cooling meal',
        snacks: 'Fresh fruits, coconut water, herbal teas'
      },
      sampleMeals: {
        breakfast: [
          'Fresh fruit salad with coconut',
          'Cooling smoothie with cucumber and mint',
          'Fresh yogurt with berries'
        ],
        lunch: [
          'Fresh salad with cooling vegetables',
          'Rice with fresh vegetables and herbs',
          'Fresh soup with cooling ingredients'
        ],
        dinner: [
          'Light salad with fresh vegetables',
          'Steamed vegetables with rice',
          'Fresh fruit with cooling herbs'
        ]
      }
    },
    Kapha: {
      title: 'Kapha-Pacifying Nutrition',
      emoji: '🌱',
      color: 'from-green-500 to-emerald-500',
      description: 'Light, warming foods to balance earth and water elements',
      principles: [
        'Favor light, warm, and dry foods',
        'Include pungent, bitter, and astringent tastes',
        'Eat lighter meals to avoid sluggishness',
        'Choose warm, cooked foods',
        'Avoid heavy, oily, and sweet foods'
      ],
      foods: {
        beneficial: [
          'Light, warm vegetables',
          'Pungent spices (ginger, black pepper, cayenne)',
          'Bitter vegetables (leafy greens, bitter melon)',
          'Light grains (quinoa, millet, barley)',
          'Warming herbs (basil, oregano, thyme)',
          'Light proteins (legumes, fish)',
          'Warm beverages (ginger tea, herbal teas)',
          'Fresh fruits (apples, pears, berries)'
        ],
        avoid: [
          'Heavy, oily foods',
          'Sweet foods and desserts',
          'Dairy products',
          'Cold foods and drinks',
          'Excessive salt',
          'Fried foods',
          'Heavy grains (wheat, rice)',
          'Sweet fruits (bananas, mangoes)'
        ]
      },
      mealTiming: {
        breakfast: '8:00-9:00 AM - Light, warming meal',
        lunch: '12:00-1:00 PM - Main meal with light foods',
        dinner: '5:00-6:00 PM - Light, early dinner',
        snacks: 'Warm herbal teas, light fruits, nuts'
      },
      sampleMeals: {
        breakfast: [
          'Light quinoa with warming spices',
          'Steamed vegetables with herbs',
          'Warm herbal tea with light fruits'
        ],
        lunch: [
          'Light soup with vegetables and spices',
          'Steamed vegetables with light grains',
          'Fresh salad with warming dressings'
        ],
        dinner: [
          'Light vegetable stir-fry',
          'Steamed vegetables with herbs',
          'Warm herbal tea'
        ]
      }
    },
    Balanced: {
      title: 'Balanced Nutrition',
      emoji: '⚖️',
      color: 'from-purple-500 to-pink-500',
      description: 'A harmonious approach to nutrition for all constitutions',
      principles: [
        'Include all six tastes in your meals',
        'Eat seasonal, fresh foods',
        'Maintain regular meal times',
        'Listen to your body\'s needs',
        'Practice mindful eating'
      ],
      foods: {
        beneficial: [
          'Seasonal fruits and vegetables',
          'Whole grains and legumes',
          'Healthy fats (olive oil, ghee, nuts)',
          'Fresh herbs and spices',
          'Quality proteins',
          'Fresh dairy in moderation',
          'Warm beverages',
          'Natural sweeteners'
        ],
        avoid: [
          'Processed and packaged foods',
          'Excessive sugar and salt',
          'Artificial additives',
          'Overcooked foods',
          'Excessive caffeine',
          'Alcohol in excess',
          'Fried foods',
          'Cold foods in excess'
        ]
      },
      mealTiming: {
        breakfast: '7:00-8:00 AM - Nourishing start to the day',
        lunch: '12:00-1:00 PM - Main meal with variety',
        dinner: '6:00-7:00 PM - Light, satisfying meal',
        snacks: 'Fresh fruits, nuts, herbal teas'
      },
      sampleMeals: {
        breakfast: [
          'Balanced breakfast with grains and fruits',
          'Fresh smoothie with seasonal ingredients',
          'Warm porridge with nuts and fruits'
        ],
        lunch: [
          'Varied meal with different food groups',
          'Fresh salad with protein and grains',
          'Warm soup with seasonal vegetables'
        ],
        dinner: [
          'Light, balanced meal',
          'Steamed vegetables with grains',
          'Fresh fruit with herbal tea'
        ]
      }
    }
  };

  const currentPlan = nutritionPlans[getConstitutionBase()];

  const saveNutritionPlan = () => {
    const updatedUser = {
      ...user,
      nutritionPlan: {
        constitution: getConstitutionBase(),
        plan: currentPlan,
        createdDate: new Date().toISOString()
      }
    };
    onUpdateUser(updatedUser);
    onNavigate('dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="glass rounded-3xl p-12 shadow-2xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center space-x-3 text-gray-600 hover:text-purple-600 transition-all duration-300 text-lg font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center space-x-3 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
              <Utensils className="w-6 h-6 text-purple-600" />
              <span className="text-lg font-semibold text-gray-700">Nutrition Guide</span>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              <div className={`w-20 h-20 bg-gradient-to-r ${currentPlan.color} rounded-3xl flex items-center justify-center shadow-2xl animate-float`}>
                <span className="text-3xl">{currentPlan.emoji}</span>
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-5xl font-bold gradient-text mb-4">{currentPlan.title}</h2>
            <p className="text-xl text-gray-600">{currentPlan.description}</p>
          </div>
        </div>

        {/* Nutrition Principles */}
        <div className={`bg-gradient-to-r ${currentPlan.color} rounded-3xl p-12 mb-12 text-white`}>
          <h3 className="text-3xl font-bold mb-8 flex items-center">
            <Sparkles className="w-8 h-8 mr-3" />
            Nutritional Principles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {currentPlan.principles.map((principle, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-white mt-1 flex-shrink-0" />
                <span className="text-lg">{principle}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Food Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Beneficial Foods */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 border-2 border-green-200">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-green-800">Foods to Include</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentPlan.foods.beneficial.map((food, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-xl">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-700 font-semibold">{food}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Foods to Avoid */}
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-3xl p-8 border-2 border-red-200">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <XCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-red-800">Foods to Avoid</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentPlan.foods.avoid.map((food, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-xl">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-red-700 font-semibold">{food}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Meal Timing */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 mb-12 border-2 border-blue-200">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-blue-800">Optimal Meal Timing</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(currentPlan.mealTiming).map(([meal, timing]) => (
              <div key={meal} className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 capitalize mb-3 text-lg">{meal}</h4>
                <p className="text-gray-600">{timing}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Meals */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <Heart className="w-8 h-8 text-purple-600 mr-3" />
            Sample Meal Ideas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(currentPlan.sampleMeals).map(([meal, ideas]) => (
              <div key={meal} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200">
                <h4 className="font-bold text-gray-900 capitalize mb-6 flex items-center text-xl">
                  <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    {meal.charAt(0).toUpperCase()}
                  </span>
                  {meal}
                </h4>
                <ul className="space-y-3">
                  {ideas.map((idea, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-3 flex-shrink-0"></div>
                      <span className="text-gray-700 font-semibold">{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-3xl p-8 mb-12">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-yellow-800 mb-4 text-2xl">Important Notes</h4>
              <ul className="text-yellow-700 text-lg space-y-2">
                <li>• These recommendations are general guidelines based on your constitution</li>
                <li>• Listen to your body and adjust according to your individual needs</li>
                <li>• Consult with a healthcare provider for specific dietary concerns</li>
                <li>• Seasonal and regional variations should be considered</li>
                <li>• Quality of food is as important as the type of food</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center">
          <button
            onClick={saveNutritionPlan}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6 px-12 rounded-2xl hover:from-purple-700 hover:to-pink-700 font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Save Nutrition Plan
          </button>
        </div>
      </div>
    </div>
  );
}