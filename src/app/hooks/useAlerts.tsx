import Swal from "sweetalert2";

export function useAlerts() {
  function confirmAlert() {
    Swal.fire({
      title: "Compra efetuada com sucesso!",
      text: "Obrigado pela compra 😊",
      icon: "success",
    });
  }

  function doubleAlert() {
    Swal.fire({
      title: "Confira:",
      text: "Você realmente deseja comprar? 😊",
      icon: "warning",
      confirmButtonText: "Sim",
    }).then((result) => {
        Swal.fire({
          position: "top-end",
          toast: true,
          icon: "success",
          title: "Compra efetuada com sucesso! 😊",
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
        });
    });
  }

  return { confirmAlert, doubleAlert };
}
