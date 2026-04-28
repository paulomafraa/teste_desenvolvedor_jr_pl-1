import os
from langchain_huggingface import HuggingFaceEndpoint, ChatHuggingFace
from langchain_core.prompts import ChatPromptTemplate

class LLMService:
    def __init__(self):
        token = os.getenv("HF_TOKEN")
        
        llm = HuggingFaceEndpoint(
            model="google/gemma-4-31B-it",
           #model="deepseek-ai/DeepSeek-V4-Flash",
            huggingfacehub_api_token=token,
            task="conversational", #tratamento de erro de provider
            temperature=0.4,
            max_new_tokens=500,
            timeout=300
        )
        
        self.chat_model = ChatHuggingFace(llm=llm)

    def summarize_text(self, text: str, lang: str) -> str:
        #dicionário de idiomas
        idiomas = {"pt": "Português", "en": "Inglês", "es": "Espanhol"}
        lang = idiomas.get(lang, "Português")

        prompt = ChatPromptTemplate.from_messages([
            ("system", "Você é um assistente especializado em resumo e tradução. Sua resposta deve conter APENAS o resumo traduzido, sem explicações adicionais e garanta tambem que não sejam inseridos caracteres que não estão presentes no texto base."),
            ("human", f"Resuma o seguinte texto e traduza o resumo para {lang}: {text}")
        ])
        
        chain = prompt | self.chat_model
        
        try:
            response = chain.invoke({})
            content = response.content

            #parsing para tratar diferenças das respostas dos providers
            if isinstance(content, list):
                return "".join([str(i.get("text", i)) if isinstance(i, dict) else str(i) for i in content]).strip()
            
            return str(content).strip()
        
        except Exception as e:
            return f"Erro ao processar resumo: {str(e)}"