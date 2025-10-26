import AboutPage from "@/components/expense_tracker/About";
import ContactPage from "@/components/expense_tracker/ContactPage";
import Footer from "@/components/expense_tracker/Footer";
import Guest from "@/components/expense_tracker/Guest";
import NavBar from "@/components/expense_tracker/NavBar";
import { dashboard, login, register } from "@/routes";
import { type SharedData } from "@/types";
import { Head, Link, usePage } from "@inertiajs/react";

export default function Welcome({
  canRegister = true,
}: {
  canRegister?: boolean;
}) {
  const { auth } = usePage<SharedData>().props;

  return (
    <>
      <Head title="Welcome">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link
          href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
          rel="stylesheet"
        />
      </Head>
      <NavBar />
      {/* This Guest page will be shown only to the new cutomers to register. if we logged in guest will be replace with dashboard */}
      {auth.user ? <div></div> : <Guest />}
      {/* <AboutPage /> */}
      <ContactPage />
      <Footer />
    </>
  );
}
