import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService } from '../../services/BookService';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-book',
  standalone: false,
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {

  bookForm!:FormGroup;
  errorMessage: any;
   constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {this.bookForm = this.fb.group({

    bookName: ['', Validators.required],

    author: ['', Validators.required],

    category: ['', Validators.required],

    price: ['', [Validators.required, Validators.min(1)]],

    quantity: ['', [Validators.required, Validators.min(1)]]

  });}

  addBook() {

    if (this.bookForm.invalid) {

      return;

    }

    this.bookService.addBook(this.bookForm.value).subscribe({

      next: (response: any) => {

        this.snackBar.open(

          response.message,

          'Close',

          {

            duration: 3000

          }

        );

        this.router.navigate(['/books']);

      },
      error: (err) => {

        console.error(err);

        if (err.error?.message) {
          this.errorMessage = err.error.message;
        }
        else {
          this.errorMessage = `Error ${err.status}: ${err.statusText}`;
        }
      }
    });
  }

  resetForm() {
    this.bookForm.reset();
  }

}
