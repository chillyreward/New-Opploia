export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px] pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif text-oppolia-primary mb-6 pt-12">Terms & Conditions</h1>
        <div className="w-16 h-[1px] bg-oppolia-accent mb-12" />
        
        <div className="space-y-8 text-oppolia-text/80 font-light leading-relaxed">
          <p>
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-oppolia-primary">1. Agreement to Terms</h2>
            <p>
              By accessing our website, you agree to be bound by these Terms and Conditions and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-oppolia-primary">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Oppolia Woodworths Kenya's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>
            <p>Under this license you may not:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials;</li>
              <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
              <li>Remove any copyright or other proprietary notations from the materials;</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-oppolia-primary">3. Products and Pricing</h2>
            <p>
              All products listed on this site are subject to availability. Oppolia Woodworths Kenya reserves the right to discontinue any product at any time. Prices for our products are subject to change without notice. We shall not be liable to you or to any third party for any modification, price change, suspension, or discontinuance of the Service or Product.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-oppolia-primary">4. Custom Orders and Consultations</h2>
            <p>
              Quotations provided through our consultation process are valid for 30 days. Custom orders require a non-refundable deposit before manufacturing begins. Due to the bespoke nature of our cabinetry and architectural solutions, cancellations or modifications are not permitted once production has commenced.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-oppolia-primary">5. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of Kenya and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
