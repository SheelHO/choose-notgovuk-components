export const Good = () => (
  <main>
    <h1 className="govuk-heading-l">Apply for your parking permit</h1>
    <p>We will use your details to decide your application.</p>
    <p>Phone us on 0300 000 0000, 8am to 6pm, Monday to Friday. It costs £60 and starts on 2 June.</p>
    <p>You need your name and address. You cannot apply twice. An officer reviews your application and sends the decision by post within 10 working days.</p>
    <Button>Continue</Button>
    <a href="/y">Find out about visitor parking</a>
    <TextInput label="Enter your full name" hint="We use this to check your identity" error="Enter your full name" name="n" />
  </main>
);
