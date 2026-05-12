import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  email = "chemhuru.panashe@gmail.com";
  emailCopied = false;

  copyEmail() {
    navigator.clipboard.writeText(this.email);
    this.emailCopied = true;

  setTimeout(() => {
    this.emailCopied = false;
  }, 2000);
}
}
