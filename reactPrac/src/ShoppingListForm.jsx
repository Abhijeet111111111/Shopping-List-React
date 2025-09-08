import { useForm } from "react-hook-form";

export default function ShoppingListForm({ renderNewList }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      quantity: "",
    },
  });

  const handleSubmit2 = (formData) => {
    renderNewList(formData);
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(handleSubmit2)}>
        <div>
          <input
            placeholder="name"
            {...register("name", { required: true, maxLength: 20 })}
          />
          {errors?.name && <p>item is required</p>}
        </div>

        <div>
          <input
            placeholder="quantity"
            {...register("quantity", { required: true })}
          />
          {errors?.quantity && <p>Quantity is required</p>}
        </div>
        <div>
          <button type="submit" >
            Submit
          </button>
        </div>
      </form>
    </>
  );
}
