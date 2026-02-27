"use client";

import * as zod from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"; //any values changes its revalidate the data
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// step 1:  create form schema from zod with objects means (variables like name,email,phonenumber)

//step 2: create useFrom inside the function component

const formSchema = zod
    .object({
        name: zod
            .string()
            .min(5, "Minimum 5 characters is required")
            .max(20, "Name must be less than 20 characters"),
        email: zod.string().email(),
        password: zod.string().min(8, "password is required"),
        passwordConfirm: zod.string().min(8, "Confirm Password is required"),
        accountType: zod.enum(["personal", "business"]),
        companyName: zod.string().optional(), //make it as optional
    })
    .refine(
        (data) => {
            return data.password === data.passwordConfirm;
        },
        {
            message: "Password and Confirm Password must be same",
            path: ["passwordConfirm"],
        }
    )
    .refine(
        (data) => {
            // return data.accountType==="business" ? data.companyName?.length!==0 : true;
            if (data.accountType === "business") {
                return !!data.companyName; //its return true;
            }

            return true;
        },
        {
            message: "Company name is required",
            path: ["companyName"],
        }
    );

function form() {
    const form = useForm<zod.infer<typeof formSchema>>({
        //with using typescript we need to tell variables data types to initialize  type means "< (any string) >" inside the useform initialize the resolver and pass the formschema
        resolver: zodResolver(formSchema), //resolver is used to validate the form data
        defaultValues: {
            //then we need to create the default values and assigned the values to the variables
            name: "",
            email: "",
            password: "",
            passwordConfirm: "",
        },
    });

    const accountType=form.watch("accountType"); //watch is used to watch the values of the form and we need to pass the variable name
    const handleSubmit = (values:zod.infer<typeof formSchema>) => {
        console.log(values);
     };

    //get the form datas from the useForm
    //onSubmit={form.handleSubmit(handleSubmit)}  in this onSubmit is a normal function inside that form.handlesubmit() is a normal call function inside that we need to pass the customize submit function because we need to check the variables whether the values is there or not

    //we need to pass the field like FormField (<FormField/>)

    // inside the formfield we need to pass the control and name in control we need to pass the form (useForm) and render property

    //inside the render property we pass the field inside the function we need to pass formItem <FormItem/> for using the formitems we need to show the error messages i.e (formMessage <FormMessage/>)

    //inside the formItem we need to pass <FormLabel> in this we will pass the label name then inside that we need to add <FormControl> for using the error messages showing labels

    //inside the formcontrol we need to pass the <Input/> for using the input field with the {...field} because we declare the function name object value is "field"

    //for form validation we add refine (method) in this we need to return true or false based on the condition so it return one function along with data that data is our variables names and inside that we will pass another object and we pass the message key value and add path array value that value is belongs to particular variable that we show the error message

    //for  select dropdown we need to add the selecttrigger <SelectTrigger> inside the selecttrigger we need to pass the <SelectValue>  these tags are inside the select tag only, after that for the options we need to add the selectcontent <SelectContent> inside that we need to add selectItem <SelectItem>

    //in the formSubmit function we need to pass values along with that need to pass zod.formSchema to take the all variables

    //for select classname we need to add in selecttrigger <SelectTrigger>
    return (
        <div>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(handleSubmit)}
                    className="flex flex-col gap-4 p-4"
                >
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => {
                            return (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Name" type="text" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => {
                            return (
                                <FormItem>
                                    <FormLabel>Email address</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Email address"
                                            type="email"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />
                     <FormField
                        control={form.control}
                        name="accountType"
                        render={({ field }) => {
                            return (
                                <FormItem>
                                    <FormLabel>Account Type</FormLabel>
                                     <Select onValueChange={field.onChange}>
                                        <FormControl>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="select an account type"/>
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="personal">Personal</SelectItem>
                                            <SelectItem value="business">Business</SelectItem>
                                        </SelectContent>
                                     </Select>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />
                    {accountType === "business" && 
                        <FormField
                            control={form.control}
                            name="companyName"
                            render={({ field }) => {
                                return (
                                    <FormItem>
                                        <FormLabel>Company Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Company Name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                );
                            }}
                        />
                    }

                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => {
                            return (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="....." type="password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />
                    <FormField
                        control={form.control}
                        name="passwordConfirm"
                        render={({ field }) => {
                            return (
                                <FormItem>
                                    <FormLabel>Confirm Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="....." type="password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />
                    <Button type="submit">Submit</Button>
                </form>
            </Form>
        </div>
    );
}
export default form;
