public class Customer {

    int id;
    String name;
    String email;
    String password;
    String address;
    String contact;
    String status;

    public Customer(int id, String name, String email, String password,
                    String address, String contact) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.address = address;
        this.contact = contact;
        this.status = "Active";
    }

    public void display() {
        System.out.println(id + " " + name + " " + email + " " + status);
    }
}