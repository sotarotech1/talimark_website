import { Component } from '@angular/core';
import { NgmMotionDirective } from "@scripttype/ng-motion";

@Component({
  selector: 'app-home',
  imports: [NgmMotionDirective],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  downloadPDF() {
    const nombre = crypto.randomUUID()

    const link = document.createElement('a');

    link.href = "/system/assets/Catalogo-Talimark-v25-03.pdf";
    link.download = `${nombre}.pdf`;

    link.click();
  }

}
