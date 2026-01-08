import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { Posts1Component } from './shared/component/posts1/posts1.component';
import { Post2Component } from './shared/component/post2/post2.component';
import { PostsSerivce } from './shared/services/post.service';

@NgModule({
  declarations: [
    AppComponent,
    Posts1Component,
    Post2Component
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
