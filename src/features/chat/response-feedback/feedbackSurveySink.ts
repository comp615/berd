export type FeedbackSurveyEventType = "appeared" | "responded";
export type ResponseFeedbackSurveyResponse = "good" | "bad" | "cleared";
export type SessionFeedbackSurveyResponse =
  | "good"
  | "fine"
  | "bad"
  | "dismissed";

interface FeedbackSurveySinkEventBase {
  sessionId: string;
  appearanceId: string;
  eventSequence: number;
  eventType: FeedbackSurveyEventType;
}

export type FeedbackSurveySinkEvent = FeedbackSurveySinkEventBase &
  (
    | {
        messageId: string;
        surveyType: "response";
        response?: ResponseFeedbackSurveyResponse;
      }
    | {
        messageId?: never;
        surveyType: "session";
        response?: SessionFeedbackSurveyResponse;
      }
  );

/** Distribution-owned transport seam; stock Berd intentionally sends nothing. */
export function feedbackSurveySink(_event: FeedbackSurveySinkEvent): void {}
