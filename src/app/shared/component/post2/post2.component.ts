import { Component, OnInit } from '@angular/core';
import { PostsSerivce } from '../../services/post.service';
import { Iposts } from '../../models/post.intreface';

@Component({
  selector: 'app-post2',
  templateUrl: './post2.component.html',
  styleUrls: ['./post2.component.scss']
})
export class Post2Component implements OnInit {
postsArr:Array<Iposts>=[]  
//postsService = new PostsSerivce()
  constructor(
        private _postsService:PostsSerivce

  ) { }

  ngOnInit(): void {
    this.postsArr= this. _postsService.fetchAllPosts()
  }

}
