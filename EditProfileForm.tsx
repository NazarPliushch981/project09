
import { useEffect } from "react";

import {
  useForm,
  type SubmitHandler,
  useFieldArray,
  Controller,
} from "react-hook-form";

import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import api from "@/shared/api/client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";
import Select from "react-select";

const languageOptions = [
  { value: "uk", label: "Українська" },
  { value: "en", label: "Англійська" },
  { value: "nl", label: "Нідерландська" },
  { value: "de", label: "Німецька" },
  { value: "fr", label: "Французька" },
  { value: "pl", label: "Польська" },
];

const editProfileScheme = z.object({
  fullName: z.string().min(1, "Введіть ПІБ"),

  email: z.email("Некоректна електронна пошта"),

  phones: z.array(
    z.object({
      number: z.string().min(7, "Некоректний номер телефону"),
    })
  ),

  languages: z.array(z.string()),

  socials: z.array(
    z.object({
      name: z.string().min(1, "Назва обов'язкова"),
      url: z.url().min(1, "Посилання обов'язкове"),
    })
  ),
});

type IEditProfileForm = z.infer<typeof editProfileScheme>;

export function EditProfileForm() {
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["profile"],

    queryFn: async (): Promise<IEditProfileForm> => {
      const response = await api.get("/api/profile");
      return response.data;
    },

    refetchOnWindowFocus: false,
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IEditProfileForm>({
    resolver: zodResolver(editProfileScheme),

    defaultValues: {
      fullName: "",
      email: "",
      phones: [],
      languages: [],
      socials: [],
    },
  });

  useEffect(() => {
    if (profileQuery.data) {
      reset(profileQuery.data);
    }
  }, [profileQuery.data, reset]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "socials",
  });

  const {
    fields: phoneFields,
    append: appendPhone,
    remove: removePhone,
  } = useFieldArray({
    control,
    name: "phones",
  });

  const onSubmit: SubmitHandler<IEditProfileForm> = async (data) => {
    try {
      const response = await api.patch("/api/profile", data);

      queryClient.setQueryData(
        ["profile"],
        response.data
      );

      alert("Профіль успішно збережено!");
    } catch {
      alert("Не вдалося зберегти профіль");
    }
  };

  if (profileQuery.isPending) {
    return <p>Завантаження профілю...</p>;
  }

  if (profileQuery.isError) {
    return <p>Не вдалося завантажити профіль</p>;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border border-blue-500 rounded-sm flex flex-col gap-4 p-5"
    >
      <h2 className="text-white text-2xl font-bold text-center">
        Редагувати профіль
      </h2>

      <label className="text-white font-bold">
        ПІБ студента
      </label>

      <input
        type="text"
        placeholder="Введіть ваше ПІБ"
        className="border border-blue-500 bg-blue-100 rounded-xl p-2 text-gray-800"
        {...register("fullName")}
      />

      {errors.fullName && (
        <p className="text-red-500">
          {errors.fullName.message}
        </p>
      )}

      <label className="text-white font-bold">
        Електронна пошта
      </label>

      <input
        type="email"
        placeholder="student@gmail.com"
        className="border border-blue-500 bg-blue-100 rounded-xl p-2 text-gray-800"
        {...register("email")}
      />

      {errors.email && (
        <p className="text-red-500">
          {errors.email.message}
        </p>
      )}

      <h3 className="text-white text-xl font-bold">
        Номери телефонів
      </h3>

      {phoneFields.map((field, index) => (
        <div key={field.id}>
          <div className="flex items-center gap-2">
            <input
              type="tel"
              placeholder="+380..."
              className="border border-blue-500 bg-blue-100 rounded-xl p-2 text-gray-800"
              {...register(`phones.${index}.number`)}
            />

            <button
              type="button"
              onClick={() => removePhone(index)}
              className="text-red-500"
            >
              <X />
            </button>
          </div>

          {errors.phones?.[index]?.number && (
            <p className="text-red-500">
              {errors.phones[index]?.number?.message}
            </p>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => appendPhone({ number: "" })}
        className="bg-blue-950 px-4 py-2 text-white rounded-xl"
      >
        Додати номер телефону
      </button>

      <h3 className="text-white text-xl font-bold">
        Володіння мовами
      </h3>

      <Controller
        name="languages"
        control={control}
        render={({ field }) => (
          <Select
            isMulti
            options={languageOptions}
            placeholder="Оберіть мови..."
            className="text-gray-800"
            value={languageOptions.filter((option) =>
              field.value.includes(option.value)
            )}
            onChange={(selected) =>
              field.onChange(
                selected.map((option) => option.value)
              )
            }
            onBlur={field.onBlur}
            name={field.name}
          />
        )}
      />

      <h3 className="text-white text-xl font-bold">
        Соціальні мережі
      </h3>

      <div className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Назва (наприклад, Instagram)"
              className="border border-blue-500 bg-blue-100 rounded-xl p-2 text-gray-800"
              {...register(`socials.${index}.name`)}
            />

            {errors.socials?.[index]?.name && (
              <p className="text-red-500">
                {errors.socials[index]?.name?.message}
              </p>
            )}

            <input
              type="text"
              placeholder="Посилання на акаунт"
              className="border border-blue-500 bg-blue-100 rounded-xl p-2 text-gray-800"
              {...register(`socials.${index}.url`)}
            />

            {errors.socials?.[index]?.url && (
              <p className="text-red-500">
                {errors.socials[index]?.url?.message}
              </p>
            )}

            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-500"
            >
              <X />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ name: "", url: "" })}
          className="bg-blue-950 px-4 py-2 text-white rounded-xl"
        >
          Додати соціальну мережу
        </button>
      </div>

      <button
        disabled={isSubmitting}
        type="submit"
        className="font-bold bg-blue-950 px-4 py-2 text-lg text-white rounded-xl"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin" />
        ) : (
          "Зберегти профіль"
        )}
      </button>
    </form>
  );
}
