import { Location, Mail, Phone } from "../components/icons";
import type { ContactInfo } from "../types";

export const LIST_CONTACTS: ContactInfo[] = [
  {
    id: 1,
    key: "email",
    titleKey: "contacts.email",
    value: "michellelusiana42@gmail.com",
    href: "mailto:michellelusiana42@gmail.com",
    icon: Mail,
  },
  {
    id: 2,
    key: "phone",
    titleKey: "contacts.phone",
    value: "+62 857-7239-4722",
    href: "tel:+6285772394722",
    icon: Phone,
  },
  {
    id: 3,
    key: "address",
    titleKey: "contacts.address",
    value: "Premiere Park 2, Tangerang",
    icon: Location,
  },
];
