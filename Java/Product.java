public class Product {

    int id;
    String name;
    String description;
    int quantity;
    double price;

    public Product(int id, String name, String description,
                   int quantity, double price) {

        this.id = id;
        this.name = name;
        this.description = description;
        this.quantity = quantity;
        this.price = price;
    }

    public void display() {
        System.out.println(id + " " + name + " Qty:" + quantity + " Price:" + price);
    }
}