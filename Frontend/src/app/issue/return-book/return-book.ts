import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { IssueService } from '../../services/IssueService';

@Component({
  selector: 'app-return-book',
  standalone: false,
  templateUrl: './return-book.html',
  styleUrl: './return-book.css'
})
export class ReturnBook implements OnInit {

  displayedColumns: string[] = [
    'student',
    'book',
    'issueDate',
    'dueDate',
    'returnDate',
    'status',
    'action'
  ];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private issueService: IssueService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadIssuedBooks();
  }

  loadIssuedBooks(): void {

    this.issueService.getIssueHistory().subscribe({

      next: (data: any) => {

        console.log("API Response:", data);

        this.dataSource.data = data;

        setTimeout(() => {
          this.dataSource.paginator = this.paginator;
        });

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  returnBook(issueId: number): void {

    if (confirm("Are you sure you want to return this book?")) {

      this.issueService.returnBook(issueId).subscribe({

        next: (res: any) => {

          this.snackBar.open(res.message, "Close", {
            duration: 3000
          });

          this.loadIssuedBooks();

        },

        error: (err) => {

          this.snackBar.open(err.error.message, "Close", {
            duration: 3000
          });

        }

      });

    }

  }

}
