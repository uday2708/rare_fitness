import { Dumbbell, HeartPulse, Flame, Trophy, Activity, Users } from 'lucide-react';

export const programsData = [
  {
    id: 1,
    title: 'Strength Training',
    description: 'Build muscle and increase your power with our comprehensive strength training program.',
    icon: Dumbbell,
  },
  {
    id: 2,
    title: 'Weight Loss',
    description: 'Effective fat-burning workouts designed to help you shed those extra pounds.',
    icon: Flame,
  },
  {
    id: 3,
    title: 'Muscle Gain',
    description: 'Hypertrophy-focused routines to maximize your muscle growth and definition.',
    icon: Trophy,
  },
  {
    id: 4,
    title: 'Cardio Fitness',
    description: 'Improve your cardiovascular health and endurance with high-intensity sessions.',
    icon: HeartPulse,
  },
  {
    id: 5,
    title: 'Personal Training',
    description: 'One-on-one coaching tailored to your specific fitness goals and needs.',
    icon: Users,
  },
  {
    id: 6,
    title: 'Beginner Fitness',
    description: 'Start your fitness journey with guided, easy-to-follow introductory workouts.',
    icon: Activity,
  },
];

export const membershipPlans = [
  {
    id: 1,
    name: 'Monthly Plan',
    duration: '1 Month',
    price: 'Contact for Price',
    features: [
      'Access to all equipment',
      'Free fitness consultation',
      'Locker room access',
      'Basic support',
    ],
    recommended: false,
  },
  {
    id: 2,
    name: 'Quarterly Plan',
    duration: '3 Months',
    price: 'Contact for Price',
    features: [
      'Access to all equipment',
      '1 Personal training session',
      'Diet plan consultation',
      'Locker room access',
      'Priority support',
    ],
    recommended: true,
  },
  {
    id: 3,
    name: 'Yearly Plan',
    duration: '12 Months',
    price: 'Contact for Price',
    features: [
      'Access to all equipment',
      '5 Personal training sessions',
      'Advanced diet plan',
      'Locker room & Towel service',
      'Premium 24/7 support',
      'Bring a guest once a month',
    ],
    recommended: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Rahul S.',
    review: 'Best gym at reasonable price. The trainers are very helpful and the equipment is top-notch.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sneha M.',
    review: 'Very neat and clean gym with a positive atmosphere. Highly recommend to anyone in Atmakur.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Karthik V.',
    review: 'Very nice and friendly environment, heavily equipped. Great place to transform your body.',
    rating: 5,
  },
];
