/** @format */

import ProfileComponent from "@/components/profile/profile";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Foluke Oladipo - Licensed Financial Professional - Georgia License #3492296",
  description:
    "Foluke Oladipo is a Licensed Financial Professional at Bildove Financial Services, helping individuals and families achieve financial success with personalized solutions tailored to their unique needs and goals.",
  alternates: { canonical: "https://www.bildovefinancialservices.com/profile" },
};

export default function ProfilePage() {
  return <ProfileComponent />;
}
