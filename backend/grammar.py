from happytransformer import HappyTextToText, TTSettings
import re

happy_tt = HappyTextToText("T5", "vennify/t5-base-grammar-correction")
beam_settings = TTSettings(num_beams=5, min_length=1)

def correct_grammar(input_text):
    END_OF_SENTENCE_PATTERN = r"[.!?]+\s+"
    sentences = re.split(END_OF_SENTENCE_PATTERN, input_text)
    print(sentences)
    corrected_sentences = []

    for sentence in sentences:
        result = happy_tt.generate_text("grammar: " + sentence, args=beam_settings)
        corrected_sentences.append(result.text)

    corrected_text = " ".join(corrected_sentences)
    print(corrected_text)
    return corrected_text

correct_grammar("The quik brwn fox jumped over the laze dog. I cannot beleive this happened! I feel so happiness.")
