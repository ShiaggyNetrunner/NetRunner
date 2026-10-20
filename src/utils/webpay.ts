interface RedirectToWebpayParams {
    url: string;
    token: string;
}

export const redirectToWebpay = ({
    url,
    token,
}: RedirectToWebpayParams) => {
    const form =
        document.createElement(
            "form"
        );

    form.method = "POST";
    form.action = url;

    const tokenInput =
        document.createElement(
            "input"
        );

    tokenInput.type =
        "hidden";

    tokenInput.name =
        "token_ws";

    tokenInput.value =
        token;

    form.appendChild(
        tokenInput
    );

    document.body.appendChild(
        form
    );

    form.submit();
};