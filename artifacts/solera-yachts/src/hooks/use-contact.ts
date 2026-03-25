import { useMutation } from "@tanstack/react-query";
import { getSubmitContactMutationOptions, type ContactRequest, type ContactResponse, type ErrorResponse } from "@workspace/api-client-react";
import type { ErrorType } from "@workspace/api-client-react/src/custom-fetch";

export function useSubmitContactForm() {
  return useMutation<ContactResponse, ErrorType<ErrorResponse>, { data: ContactRequest }>(
    getSubmitContactMutationOptions()
  );
}
