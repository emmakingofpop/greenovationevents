import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  numberNav : number = 100
  // Example sections data (replace with actual data or API fetch logic)
  sections = [
    {
      title: 'Greenovation Events Values',
      content: [
        'Ethical Sustainability: We are dedicated to minimizing environmental impact through eco-friendly practices in all aspects of event management, from using sustainable materials to implementing waste reduction strategies, all while adhering to ethical standards.',
        'Innovation: We provide innovative, automated solutions to maximize efficiency and ensure seamless service delivery, setting new standards in sustainable event planning.',
        'Community Engagement: We support local businesses and non-profits to promote local economies and strengthen community ties, ensuring our events benefit both the environment and the communities we serve.',
	'Transparency and Accountability: We are committed to being transparent about our sustainability practices and their impact, including calculating the carbon footprint of each event and investing in carbon offset projects to neutralize emissions.',
	'Excellence in Service: We deliver exceptional, personalized service that exceeds client expectations, managing every detail from concept to execution with a focus on quality and sustainability.',
	'Customer-Centric Approach: Our clients are at the heart of everything we do. We work closely with them to understand their needs and preferences, ensuring that each event is personalized and impactful.'
      ]
    },
    {
      title: 'Ethics and Compliance',
      content: [
        'Our Ethical Principles: We act with honesty and integrity in all our interactions, ensuring that our actions are aligned with our values and commitments.',
        'Transparency: We maintain transparency in our communications and operations, providing clear and accurate information to our clients, partners, and stakeholders.',
        'Respect: We treat everyone with respect and dignity, fostering an inclusive and collaborative environment.',
	'Accountability: We take responsibility for our actions and decisions, striving to meet the highest standards of professional conduct.',
	'Sustainability: We are dedicated to promoting sustainable practices and minimizing our environmental impact in all aspects of event management.',
	'Compliance Program: We have established comprehensive policies and procedures to guide our operations and ensure compliance with legal and regulatory requirements.'
      ]
    },
    {
      title: 'Privacy Policy',
      content: [
        'Information We Collect: Personal Information such as your name, email address, phone number, and mailing address when you contact us, register for our events, or use our services. Usage Data: We collect information on how you access and use our website. This includes your IP address, browser type, pages visited, and the time spent on those pages. Cookies: We use cookies to improve your experience on our website. Cookies are small files stored on your device that help us remember your preferences and understand how you use our site.',
        'How We Use Your Information: To Provide Services, Improve Our Website, and Communicate with you. We may use your contact information to send you updates, newsletters, and promotional materials. You can opt-out of these communications at any time.',
        'Sharing Your Information: We do not sell, trade, or otherwise transfer your personal information to outside parties except in the following circumstances: Service Providers who assist us in operating our website and conducting our business, and Legal Requirements where we may disclose your information if required by law or in response to a legal request.',
	'Security: We implement a variety of security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee its absolute security.',
	'Your Rights: You have the right to access, update, and delete your personal information. If you wish to exercise these rights, please contact us at info&#64;greenovationevents.com.'
      ]
    },
    {
	    title: 'Terms of Use',
	    content: [
		    'Use of the Website: By accessing and using our website, you agree to comply with and be bound by these Terms of Use. Eligibility: You must be at least 18 years old to use our website. User Conduct: You agree not to use our website for any unlawful purpose or in a way that may harm our reputation. Account Security: If you create an account on our website, you are responsible for maintaining the security of your account and for all activities that occur under your account.',
		    'Intellectual Property: All content on our website, including text, graphics, logos, and images, is the property of Greenovation Events and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without our express written permission.',
		    'Limitation of Liability: Greenovation Events will not be liable for any damages arising from the use of our website. This includes direct, indirect, incidental, and consequential damages.',
		    'Third-Party Links: Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of these websites.',
		    'Termination: We reserve the right to terminate or suspend your access to our website at our sole discretion, without notice, for conduct that we believe violates these Terms of Use or is harmful to other users of the website.'
	    ]
    },
    {
	    title: 'Legal',
	    content: [
		    'General Information: The information provided on this website is for general informational purposes only. While we strive to ensure the accuracy of the information, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Any reliance you place on such information is therefore strictly at your own risk.',
		    'Limitation of Liability: In no event will Greenovation Events be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.',
		    'Intellectual Property Rights: All content on this website, including text, graphics, logos, and images, is the property of Greenovation Events and is protected by intellectual property laws. Unauthorized use of this content is prohibited.',
		    'Governing Law: This Legal Notice is governed by the laws of South Africa. Any disputes arising from the use of our website will be resolved in the courts of South Africa.',
		    'Contact Information: If you have any questions about this Legal Notice, please contact us at: Email: info&#64;greenovationevents.com, Phone: +27 78 232 4084'
	    ]
    }
  ];

  toggle(nav: number): void {
    this.numberNav = nav
  }


}
