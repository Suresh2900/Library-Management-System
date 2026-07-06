import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService } from '../../services/BookService';
import { Router } from '@angular/router';
import { IssueService } from '../../services/IssueService';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../services/UserService';

@Component({
  selector: 'app-issue-book',
  standalone: false,
  templateUrl: './issue-book.html',
  styleUrl: './issue-book.css',
})
export class IssueBook implements OnInit{

  books: any[] = [];
  users: any[] = [];
  issueForm!: FormGroup;

  constructor(

    private fb: FormBuilder,

    private bookService: BookService,

    private userService: UserService,

    private issueService: IssueService,

    private snackBar: MatSnackBar,

    private router: Router

  ){
    this.issueForm = this.fb.group({

      userId: ['', Validators.required],

      bookId: ['', Validators.required]

    });
  }

  ngOnInit(): void {

    this.loadBooks();

    this.loadUsers();

  }

  loadBooks() {

    this.bookService.getAllBooks().subscribe({

      next: (data) => {

        this.books = data;

      },

      error: (error) => {

        console.log(error);

      }

    });

  }

  loadUsers() {

    this.userService.getAllUsers().subscribe({

      next: (data) => {

        this.users = data;

      },

      error: (error) => {

        console.log(error);

      }

    });

  }

  issueBook() {

    if (this.issueForm.invalid) {

      return;

    }

    this.issueService.issueBook(this.issueForm.value).subscribe({

      next: (response: any) => {

        this.snackBar.open(response.message, 'Close', {

          duration: 3000

        });

        this.router.navigate(['/history']);

      },

      error: (error) => {

        this.snackBar.open(error.error.message, 'Close', {

          duration: 3000

        });

      }

    });

  }

}
