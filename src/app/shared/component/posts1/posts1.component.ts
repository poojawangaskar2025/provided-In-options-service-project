import { Component, OnInit } from '@angular/core';
import { PostsSerivce } from '../../services/post.service';
import { Iposts } from '../../models/post.intreface';

@Component({
  selector: 'app-posts1',
  templateUrl: './posts1.component.html',
  styleUrls: ['./posts1.component.scss']
})
export class Posts1Component implements OnInit {
postsArr: Array<Iposts>=[]
  //postsService = new PostsSerivce()
  constructor(
    private _postsService:PostsSerivce
  ) { }

  ngOnInit(): void {
   //this.postsArr= this.postsService.fetchAllPosts()
  this.postsArr= this._postsService.fetchAllPosts()
  
  }
onlastpostremove(){
  //console.log(`click!!`)
  this.postsArr.pop()
}
}
