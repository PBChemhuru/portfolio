import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
email = "chemhuru.panashe@gmail.com";
  emailCopied = false;

  copyEmail() {
    navigator.clipboard.writeText(this.email);
    this.emailCopied = true;

  setTimeout(() => {
    this.emailCopied = false;
  }, 2000);
}

downloadResume() {
  const link = document.createElement('a');
  link.href = 'files/Panashe Benjamin Chemhuru Resume_6.pdf';
  link.download = 'Chemhuru_Panashe_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

}
