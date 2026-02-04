
import React from 'react';
import { Product, Testimonial } from './types';

export const MAIN_PRODUCT: Product = {
  id: 'orange-gel-01',
  name: 'Orange Exfoliating Whitening Gel',
  price: 549,
  originalPrice: 1200,
  description: 'ত্বকের মৃত কোষ দূর করে ত্বককে করবে উজ্জ্বল ও কোমল। ন্যাচারাল অরেঞ্জ এক্সট্রাক্ট সমৃদ্ধ এই জেলটি শরীরের যেকোনো কালচে দাগ দূর করতে সাহায্য করে।',
  image: 'https://f.nooncdn.com/p/pzsku/Z48AD48E7A1A9E4933715Z/45/_/1691528683/01114229-117d-4ba3-822f-d13612de8037.jpg??auto=format&fit=crop&q=80&w=800'
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'সুলতানা রাজিয়া',
    rating: 5,
    comment: 'আমি এটি ১ সপ্তাহ ব্যবহার করেছি। আমার কনুইয়ের কালো দাগ অনেক কমে গেছে। খুব ভালো পণ্য!',
    location: 'ঢাকা',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnh5h7_otAeVlXq2tle9WrgWpvDE1i1ieInQ&s?u=1'
  },
  {
    id: 2,
    name: 'মেহেদী হাসান',
    rating: 5,
    comment: 'একবার ব্যবহারেই ফলাফল বোঝা যায়। ডেলিভারিও খুব দ্রুত ছিল। ধন্যবাদ!',
    location: 'চট্টগ্রাম',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtgyTDMUywn39nEWdZObq2dSSc3RVRf548LQ&s?u=2'
  },
  {
    id: 3,
    name: 'নুসরাত জাহান',
    rating: 4,
    comment: 'অরেঞ্জ ফ্লেভারটা খুব সুন্দর। একদম ন্যাচারাল ফিল হয়। ত্বক অনেক ফ্রেশ লাগে।',
    location: 'সিলেট',
    avatar: 'https://i.pravatar.cc/150?u=3'
  }
];

export const BENGALI_FEATURES = [
  {
    title: 'মৃত কোষ দূর করে',
    description: 'ত্বকের গভীর থেকে ময়লা ও মৃত কোষ বের করে আনে।',
    icon: '✨'
  },
  {
    title: 'ত্বক উজ্জ্বল করে',
    description: 'ত্বকের স্বাভাবিক উজ্জ্বলতা ফিরিয়ে আনে এবং কালো দাগ দূর করে।',
    icon: '🌞'
  },
  {
    title: 'মসৃণ ও কোমল ত্বক',
    description: 'ব্যবহারের পর ত্বক হবে একদম শিশুর মতো কোমল।',
    icon: '🍑'
  }
];
