<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        // Query featured properties
        $products = Product::latest()->take(6)->get();

        $stats = [
            ['value' => 'KES 15B+', 'label' => 'Property Portfolio Managed'],
            ['value' => '500+', 'label' => 'Luxury Homes Handled'],
            ['value' => '12+', 'label' => 'Years of Excellence in Nairobi'],
            ['value' => '98%', 'label' => 'Client Satisfaction Rate'],
        ];

        $testimonials = [
            [
                'name' => 'Sarah Sterling',
                'location' => 'Expats Community, Karen',
                'quote' => 'Marete & Co helped us find our dream home in Karen. Their attention to detail, discrete representation, and unmatched negotiation skills were outstanding.',
            ],
            [
                'name' => 'David Mwangi',
                'location' => 'Investor, Westlands',
                'quote' => 'I have worked with Marete & Co on several off-plan and land acquisitions. They are the most professional and transparent real estate advisory in Kenya.',
            ],
            [
                'name' => 'H. E. Ambassador Jean-Pierre',
                'location' => 'Diplomatic Blue Zone, Runda',
                'quote' => 'Finding a home that meets our stringent security requirements was a challenge. Marete & Co delivered the perfect villa with speed and absolute privacy.',
            ],
        ];

        $faqs = [
            [
                'q' => 'Can foreigners buy property in Kenya?',
                'a' => 'Yes, foreigners can purchase land and buildings in Kenya. However, under the Constitution, foreigners can only hold leasehold land for a term of up to 99 years, not freehold agricultural land, unless special exemptions apply.',
            ],
            [
                'q' => 'What is the property buying process in Kenya?',
                'a' => 'The process includes: 1) Selecting a property and signing an offer letter; 2) Performing an official search of the title deed; 3) Drafting and signing a Sale Agreement; 4) Paying the deposit (usually 10%-20%); 5) Paying stamp duty and registering the transfer of title under legal representation.',
            ],
            [
                'q' => 'How much is stamp duty in Kenya?',
                'a' => 'Stamp duty is a tax paid to the government on property transfers. It is currently 4% of the property value for properties within municipalities/cities (like Nairobi) and 2% for properties in rural areas.',
            ],
            [
                'q' => 'Do you manage rental properties on behalf of landlords?',
                'a' => 'Yes, Marete & Co Realty offers full-service property management. We handle tenant sourcing, vetting, rent collection, routine maintenance, and monthly financial reporting, giving landlords complete peace of mind.',
            ],
            [
                'q' => 'What is an off-plan property investment?',
                'a' => 'Off-plan means purchasing a property before it is constructed, based on architectural designs and models. It offers lower pricing than completed projects and provides flexible payment plans over the construction period, yielding excellent capital gains.',
            ],
        ];

        return Inertia::render('Home', [
            'products' => $products,
            'stats' => $stats,
            'testimonials' => $testimonials,
            'faqs' => $faqs,
        ]);
    }
}
