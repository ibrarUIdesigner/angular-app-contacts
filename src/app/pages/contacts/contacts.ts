import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  FileIcon,
  PlusIcon,
  Mail,
  MessageSquareMoreIcon,
  PhoneCallIcon,
  Ellipsis,
  Search,
  User,
  ArrowLeft,
  Building,
  BriefcaseBusiness,
  Timer,
} from 'lucide-angular';

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: 'active' | 'inactive';
  avatar: string;
  lastContacted?: string;
}

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {
  readonly FileIcon = FileIcon;
  readonly PlusIcon = PlusIcon;
  readonly Mail = Mail;
  readonly MessageSquareMoreIcon = MessageSquareMoreIcon;
  readonly PhoneCallIcon = PhoneCallIcon;
  readonly Ellipsis = Ellipsis;
  readonly Search = Search;
  readonly User = User;
  readonly ArrowLeft = ArrowLeft;
  readonly Building = Building;
  readonly BriefcaseBusiness = BriefcaseBusiness;
  readonly Timer = Timer;
  searchTerm: string = '';
  selectedContact: Contact | null = null;
  showContactDetail: boolean = false;
  filterStatus: 'all' | 'active' | 'inactive' = 'all';

  contacts: Contact[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      company: 'Acme Inc',
      position: 'Product Manager',
      status: 'active',
      avatar:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuNhTZJTtkR6b-ADMhmzPvVwaLuLdz273wvQ&s',
      lastContacted: '2023-10-15',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+1 (555) 987-6543',
      company: 'TechCorp',
      position: 'CTO',
      status: 'active',
      avatar:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn9zilY2Yu2hc19pDZFxgWDTUDy5DId7ITqA&s',
      lastContacted: '2023-10-20',
    },
    {
      id: 3,
      name: 'Robert Johnson',
      email: 'robert.johnson@example.com',
      phone: '+1 (555) 456-7890',
      company: 'Johnson & Co',
      position: 'Sales Director',
      status: 'inactive',
      avatar:
        'https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.jpg?s=612x612&w=0&k=20&c=tyLvtzutRh22j9GqSGI33Z4HpIwv9vL_MZw_xOE19NQ=',
      lastContacted: '2023-09-05',
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      phone: '+1 (555) 234-5678',
      company: 'Davis Enterprises',
      position: 'Marketing Manager',
      status: 'active',
      avatar:
        'https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg=',
      lastContacted: '2023-10-18',
    },
    {
      id: 5,
      name: 'Michael Wilson',
      email: 'michael.wilson@example.com',
      phone: '+1 (555) 876-5432',
      company: 'Wilson Technologies',
      position: 'CEO',
      status: 'active',
      avatar:
        'https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg',
      lastContacted: '2023-10-22',
    },
    {
      id: 6,
      name: 'Sarah Brown',
      email: 'sarah.brown@example.com',
      phone: '+1 (555) 345-6789',
      company: 'Brown & Associates',
      position: 'HR Director',
      status: 'inactive',
      avatar:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7v3ZFuC7uYQ9B-y0B3FZ00wOZUpfeozYhSeLXIlOBzkYSXEaEnV8JKlgMtVU1MmQb6Hs&usqp=CAU',
      lastContacted: '2023-08-30',
    },
  ];

  get filteredContacts() {
    return this.contacts.filter((contact) => {
      // Filter by search term
      const matchesSearch =
        contact.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        contact.company.toLowerCase().includes(this.searchTerm.toLowerCase());

      // Filter by status
      const matchesStatus =
        this.filterStatus === 'all' || contact.status === this.filterStatus;

      return matchesSearch && matchesStatus;
    });
  }

  selectContact(contact: Contact) {
    this.selectedContact = contact;
    this.showContactDetail = true;
  }

  closeContactDetail() {
    this.showContactDetail = false;
    this.selectedContact = null;
  }
}
