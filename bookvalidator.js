import * as z from "zod";
export const bookValidator=z.object({
    Mailname:z.string().nonempty("Mailname should not empty"),
    Firstname:z.string().nonempty("Firstname should not be empty"),
    Lastname:z.string().nonempty("Lastname should not be empty"),
    Email:z.string().email("invalid should not be empty"),
    Phone:z.string().min(10,"phone number must be 10 digits").max(10,"phone number must be 10 digits"),
    StreetAddress:z.string().nonempty("Street Address should not be empty"),
    PostalCode:z.string().length(6,"postal code must be 6 digits"),
    City:z.string().nonempty("City should not be empty"),
    Country:z.string().nonempty("Country should not be empty"),
    Labels:z.string().nonempty("Labels should not be empty")
})
