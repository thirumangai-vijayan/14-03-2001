"use client";
import { useState } from "react";
import * as zod from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { Textarea } from "@/components/ui/textarea"

function Contact() {
    const formSchema = zod
        .object({
            name: zod
                .string()
                .min(5, "Minimum 5 characters is required")
                .max(20, "Name must be less than 20 characters"),
            email: zod.string().email({
                message: "Email is required",
            }),
            message: zod.string(),
        });
    const form = useForm<zod.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const handleSubmit = async (values: zod.infer<typeof formSchema>) => {
        setStatus("idle");
        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                body: JSON.stringify({
                    name: values.name,
                    email: values.email,
                    message: values.message,
                }),
                headers: {
                    'Content-Type': "application/json",
                },
            });

            if (response.ok) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error('Failed to send message:', error);
            setStatus("error");
        }
    };
    return (
        <div>
            {/* <div className="row-start-1 row-end-4 mb-4"> */}
                {/* <div className="grid grid-cols-3 gap-4">
                    <h2 className="text-2xl">Get in touch</h2>
                </div> */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSubmit)}
                                className="w-110 flex flex-col gap-6 p-4"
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
                                                <FormLabel>Email Address</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Email" type="email" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        );
                                    }}
                                />
                                
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => {
                                        return (
                                            <FormItem>
                                                <FormLabel>Message</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="Type your message here." {...field}/>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        );
                                    }}
                                />

                                <Button
                                    type="submit"
                                    variant="secondary"
                                    disabled={form.formState.isSubmitting}
                                >
                                    {form.formState.isSubmitting ? "Sending..." : "Submit"}
                                </Button>

                                {status === "success" && (
                                    <p className="text-sm font-medium text-green-600 dark:text-green-400">
                                        ✅ Thanks! Your message has been sent successfully.
                                    </p>
                                )}
                                {status === "error" && (
                                    <p className="text-sm font-medium text-red-600 dark:text-red-400">
                                        ⚠️ Something went wrong. Please try again later.
                                    </p>
                                )}
                            </form>
                        </Form>
                    </div>
                </div>
            {/* </div> */}
        </div>
    )
}

export default Contact