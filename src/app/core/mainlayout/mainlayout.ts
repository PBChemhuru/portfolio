import { Component, OnInit, HostListener } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Footer } from "../footer/footer";
import { Contact } from '../../features/contact/contact';
import { Hero } from '../../features/hero/hero';
import { Experience } from '../../features/experience/experience';
import { Skills } from '../../features/skills/skills';
import { Projects } from '../../features/projects/projects';

@Component({
  selector: 'app-mainlayout',
  imports: [Navbar, Footer, Contact, Hero, Experience, Skills, Projects],
  templateUrl: './mainlayout.html',
  styleUrl: './mainlayout.css',
})
export class Mainlayout {

  showScrollTop = false;


  @HostListener('window:scroll')
  onWindowScroll() {
    this.showScrollTop = window.scrollY > 300;
  }
  

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}