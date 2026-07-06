import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService } from '../../services/BookService';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-book',
  standalone: false,
  templateUrl: './update-book.html',
  styleUrl: './update-book.css',
})
export class UpdateBook implements OnInit {

  bookId!: number;
  bookForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {

    this.bookForm = this.fb.group({
      bookName: ['', Validators.required],
      author: ['', Validators.required],
      category: ['', Validators.required],
      price: ['', Validators.required],
      quantity: ['', Validators.required]
    });

  }

  ngOnInit(): void {

    // Get book id from URL
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));

    // Load book details
    this.bookService.getBookById(this.bookId).subscribe(res => {
      this.bookForm.patchValue(res);
    });

  }

  updateBook(): void {

    if (this.bookForm.invalid) {
      return;
    }

    this.bookService.updateBook(this.bookId, this.bookForm.value).subscribe({
      next: () => {
        this.snackBar.open('Book updated successfully', 'Close', {
          duration: 3000
        });
        this.router.navigate(['/books']);
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Failed to update book', 'Close', {
          duration: 3000
        });
      }
    });

  }

}
