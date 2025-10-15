import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    // ...тут твои компоненты
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule  // Добавь сюда
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
