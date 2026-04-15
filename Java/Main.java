import java.util.*;

public class GroceryApp {

    static Scanner sc = new Scanner(System.in);

    static ArrayList<Customer> customers = new ArrayList<>();
    static ArrayList<Product> products = new ArrayList<>();

    public static void main(String[] args) {

        while (true) {

            System.out.println("\n===== ONLINE GROCERY SYSTEM =====");
            System.out.println("1 Register Customer");
            System.out.println("2 Update Customer");
            System.out.println("3 Add Product");
            System.out.println("4 Highest Price Product");
            System.out.println("5 Sort Product by Quantity");
            System.out.println("6 Deactivate Customer");
            System.out.println("7 Activate Customer");
            System.out.println("8 Search Customer by Email Domain");
            System.out.println("9 Calculate Total Price");
            System.out.println("10 View All Customers");
            System.out.println("11 View All Products");
            System.out.println("12 Exit");

            int choice = sc.nextInt();

            switch (choice) {

                case 1: registerCustomer(); break;
                case 2: updateCustomer(); break;
                case 3: addProduct(); break;
                case 4: highestPrice(); break;
                case 5: sortQuantity(); break;
                case 6: deactivateCustomer(); break;
                case 7: activateCustomer(); break;
                case 8: searchByDomain(); break;
                case 9: calculateTotal(); break;
                case 10: viewCustomers(); break;
                case 11: viewProducts(); break;
                case 12: System.exit(0);
            }
        }
    }

    static void registerCustomer() {

        sc.nextLine();

        System.out.println("Enter Name:");
        String name = sc.nextLine();

        System.out.println("Enter Email:");
        String email = sc.nextLine();

        System.out.println("Enter Password:");
        String pass = sc.nextLine();

        System.out.println("Enter Address:");
        String address = sc.nextLine();

        System.out.println("Enter Contact:");
        String contact = sc.nextLine();

        int id = (int)(Math.random() * 90000) + 10000;

        Customer c = new Customer(id, name, email, pass, address, contact);

        customers.add(c);

        System.out.println("Customer Registration successful for " + id);
    }

    static void updateCustomer() {

        System.out.println("Enter Customer ID:");
        int id = sc.nextInt();

        for (Customer c : customers) {

            if (c.id == id) {

                sc.nextLine();

                System.out.println("Enter Name:");
                c.name = sc.nextLine();

                System.out.println("Enter Email:");
                c.email = sc.nextLine();

                System.out.println("Enter Password:");
                c.password = sc.nextLine();

                System.out.println("Enter Address:");
                c.address = sc.nextLine();

                System.out.println("Enter Contact:");
                c.contact = sc.nextLine();

                System.out.println("Your Details updated successfully");
                return;
            }
        }

        System.out.println("Customer not found");
    }

    static void addProduct() {

        sc.nextLine();

        System.out.println("Enter Product Name:");
        String name = sc.nextLine();

        System.out.println("Enter Description:");
        String desc = sc.nextLine();

        System.out.println("Enter Quantity:");
        int qty = sc.nextInt();

        System.out.println("Enter Price:");
        double price = sc.nextDouble();

        int id = (int)(Math.random() * 900000);

        Product p = new Product(id, name, desc, qty, price);

        products.add(p);

        System.out.println("Product added successfully");
    }

    static void highestPrice() {

        if (products.isEmpty()) {
            System.out.println("Product List is Empty");
            return;
        }

        Product max = products.get(0);

        for (Product p : products) {
            if (p.price > max.price)
                max = p;
        }

        System.out.println("Highest price product:");
        max.display();
    }

    static void sortQuantity() {

        if (products.isEmpty()) {
            System.out.println("Product List is Empty");
            return;
        }

        products.sort((a, b) -> b.quantity - a.quantity);

        for (Product p : products)
            p.display();
    }

    static void deactivateCustomer() {

        System.out.println("Enter Customer ID:");
        int id = sc.nextInt();

        for (Customer c : customers) {
            if (c.id == id) {
                c.status = "Inactive";
                System.out.println("Your Profile is Inactivated Successfully");
                return;
            }
        }
    }

    static void activateCustomer() {

        System.out.println("Enter Customer ID:");
        int id = sc.nextInt();

        for (Customer c : customers) {
            if (c.id == id) {
                c.status = "Active";
                System.out.println("Your Profile is Activated Successfully");
                return;
            }
        }
    }

    static void searchByDomain() {

        sc.nextLine();

        System.out.println("Enter email domain (gmail/yahoo):");
        String domain = sc.nextLine();

        boolean found = false;

        for (Customer c : customers) {

            if (c.email.contains(domain)) {

                System.out.println(c.id + " " + c.name + " " + c.email);
                found = true;
            }
        }

        if (!found)
            System.out.println("No such customer is registered with " + domain);
    }

    static void calculateTotal() {

        if (products.isEmpty()) {
            System.out.println("No products available");
            return;
        }

        double total = 0;

        while (true) {

            System.out.println("Enter Product ID (0 to stop):");
            int id = sc.nextInt();

            if (id == 0)
                break;

            for (Product p : products) {

                if (p.id == id) {

                    System.out.println("Enter quantity:");
                    int q = sc.nextInt();

                    if (q > p.quantity) {
                        System.out.println("Not enough stock");
                    } else {
                        total += p.price * q;
                    }
                }
            }
        }

        System.out.println("Total Price = " + total);
    }

    static void viewCustomers() {

        for (Customer c : customers)
            c.display();
    }

    static void viewProducts() {

        for (Product p : products)
            p.display();
    }
}