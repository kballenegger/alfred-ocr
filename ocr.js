#!/usr/bin/env osascript -l JavaScript

ObjC.import("AppKit");
ObjC.import("Vision");
ObjC.import("CoreImage");

function run() {
  const pasteboard = $.NSPasteboard.generalPasteboard;
  const imgData = pasteboard.dataForType($.NSPasteboardTypeTIFF) ||
                  pasteboard.dataForType($.NSPasteboardTypePNG);

  if (!imgData || imgData.isNil()) {
    return JSON.stringify({ alfredworkflow: { arg: "", variables: { error: "No image on clipboard" } } });
  }

  const ciImage = $.CIImage.imageWithData(imgData);
  if (!ciImage || ciImage.isNil()) {
    return JSON.stringify({ alfredworkflow: { arg: "", variables: { error: "Could not read image data" } } });
  }

  const request = $.VNRecognizeTextRequest.alloc.init;
  request.recognitionLevel = 1; // VNRequestTextRecognitionLevelAccurate
  request.usesLanguageCorrection = true;

  const handler = $.VNImageRequestHandler.alloc.initWithCIImageOptions(ciImage, $());
  handler.performRequestsError($.NSArray.arrayWithObject(request), $());

  const results = request.results;
  const lines = [];
  for (let i = 0; i < results.count; i++) {
    const observation = results.objectAtIndex(i);
    const candidates = observation.topCandidates(1);
    if (candidates.count > 0) {
      lines.push(candidates.objectAtIndex(0).string.js);
    }
  }

  const text = lines.join("\n");

  if (text.length === 0) {
    return JSON.stringify({ alfredworkflow: { arg: "", variables: { error: "No text recognized" } } });
  }

  return text;
}
