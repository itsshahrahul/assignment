import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  country: z.string().min(2, "Country is required"),
});

type FormData = z.infer<typeof schema>;

export default function Step2({ onNext, onBack, defaultValues }: { onNext: (data: FormData) => void; onBack: () => void; defaultValues: any }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <div className="mb-4">
        <label className="block mb-1">Address</label>
        <input {...register("address")} className="border p-2 w-full" />
        {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block mb-1">City</label>
        <input {...register("city")} className="border p-2 w-full" />
        {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block mb-1">Country</label>
        <input {...register("country")} className="border p-2 w-full" />
        {errors.country && <p className="text-red-500 text-sm">{errors.country.message}</p>}
      </div>

      <div className="flex justify-between">
        <button type="button" onClick={onBack} className="bg-gray-400 text-white px-4 py-2 rounded">
          Back
        </button>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Next
        </button>
      </div>
    </form>
  );
}
