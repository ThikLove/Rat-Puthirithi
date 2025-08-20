import { Injectable } from '@angular/core';
declare const Swal: any;

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() {
    let cart = localStorage.getItem('cart_item') ?? '[]';
        this.cart_item = JSON.parse(cart);
   }
  private cart_item: any[] = [];

  addToCart(product: any): void {
    let dpl_index = this.cart_item.findIndex(x => x.id === product.id);
    if (dpl_index > -1) {
      this.cart_item[dpl_index].quantity += 1;
    } else {
      product.quantity = 1; // Initialize quantity to 1
      product.is_select = false ; 
      this.cart_item.push(product);
    }
    localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
  }
  
    increaseQuantity(item: any) {
    let index = this.cart_item.findIndex(X => X.id === item.id);
    if (index !== -1) {
      if (!this.cart_item[index].quantity) {
        this.cart_item[index].quantity = 1;
      }
      this.cart_item[index].quantity++;
      localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
    }
  }

  decreaseQuantity(item: any) {
    let index = this.cart_item.findIndex(x => x.id === item.id);
    if (index !== -1 && this.cart_item[index].quantity > 1) {
      this.cart_item[index].quantity--;
      localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
    }
  }
removeItem(item: any) {
  Swal.fire({
    title: "Are you sure? 🐰",
    text: "This item will hop away forever!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it! 💖",
    cancelButtonText: "Cancel 🌸",
    confirmButtonColor: "#ff6b81", // Cute pink-red button
    cancelButtonColor: "#a29bfe", // Soft lavender button
    background: "#fff0f6", // Light pastel pink background
    color: "#4a4a4a", // Soft dark text
    iconColor: "#ff7675", // Pastel warning icon
    customClass: {
      popup: "rounded-3xl shadow-md", // Rounded & soft shadow
      title: "text-lg font-semibold",
      confirmButton: "btn px-5 py-2 rounded-full shadow",
      cancelButton: "btn px-5 py-2 rounded-full shadow"
    },
    buttonsStyling: false
  }).then((result: any) => {
    if (result.isConfirmed) {
      let index = this.cart_item.findIndex(x => x.id === item.id);
      this.cart_item.splice(index, 1);
      localStorage.setItem('cart_item', JSON.stringify(this.cart_item));

      Swal.fire({
        title: "Deleted! 🌟",
        text: "Your item has been removed cutely.",
        icon: "success",
        confirmButtonText: "Yay! 🎀",
        confirmButtonColor: "#55efc4", // Mint green button
        background: "#f0f9ff", // Light pastel blue
        color: "#2d3436", // Gentle dark text
        iconColor: "#00cec9" // Cute teal icon
      });
    }
  });
}




  getCartTotal () {
    let total = 0;
    this.cart_item.forEach(x => {
      if (x.is_select) {
        total += x.price * x.quantity;

      }
    });
    return total;
  }

  selectCartItem(item: any) {
    let index = this.cart_item.findIndex(X => X.id === item.id);
    this.cart_item[index].is_select = !this.cart_item[index].is_select;
    localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
    
  }

  getCartItem () {
    return this.cart_item;
  }
}
