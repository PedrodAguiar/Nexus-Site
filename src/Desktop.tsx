import React from "react";

const imgPhoneCall = "/assets/1ec2e17b-7b7f-4942-941e-3084a1c23672.svg";
const imgChevronRight = "/assets/8ec9e483-d57d-4081-b14d-503264eff71d.svg";
const serviceIcons = [
  "/assets/ae9c291e-9b11-4fe9-b951-365346d91488.svg",
  "/assets/3f6368b5-c12c-4fbd-bb53-3abf49b987c7.svg",
  "/assets/b9189281-a228-49e1-af55-06c4dffefa93.svg",
  imgPhoneCall,
  "/assets/99dd2df7-4d98-4e8a-bbd4-5f4b9c74528c.svg",
];
const imgHeroImage = "/assets/0a50d287-0a27-4131-8a46-292087bfd5e3.png";
const imgHeroImage1 = "/assets/9a1f2715-cae1-4b3e-b9a7-c1d3e1affb58.png";
const imgImage1 = "/assets/aef3ed1a-f799-4389-b34c-06144b4d131d.png";
const imgPremiumRoomPhoto = "/assets/dc89e073-785e-406b-b628-01d5d11d15ce.png";
const imgImage2 = "/assets/d8161975-d69c-45d8-a21a-00d473c08be4.png";
const imgFlorianopolisAerial = "/assets/9ab1222e-77d4-4aad-9ad8-fcfc2aa15b4f.png";
const imgLine = "/assets/79bef9db-1898-4024-95c4-555224ebe4cd.svg";
const imgFrame5 = "/assets/3d7bfb16-71e6-4fa9-8271-66e40955fd05.svg";
const imgLine1 = "/assets/aef8b1f9-1f95-4bf8-ac8c-f86eac40c8e0.svg";
const imgCheck = "/assets/9ffcb2d3-0ee6-4186-9314-ce785f092f3b.svg";
const imgPhone = "/assets/f57dcaa8-ff89-49ab-9314-bebc3a35b5b1.svg";
const imgMail = "/assets/6271cd1c-fd41-488e-9e1f-e8c83e5f0086.svg";
const imgInstagram = "/assets/accd8a0a-a628-48a4-a20f-44d725b8fa9f.svg";
const imgLine2 = "/assets/412532a1-e6b8-4bc3-9748-b20b1d740c11.svg";

function ProcessStep({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[16px] items-start relative w-[296px]"} data-node-id="1:481" data-name="Process Step">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="1:482" data-name="step-content">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1:483" data-name="step-top-row">
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[normal] relative shrink-0 text-[#a68538] text-[40px] whitespace-nowrap" data-node-id="1:484">
            01
          </p>
          <div className="bg-white border border-[#f5efea] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[24px] shrink-0 size-[48px]" data-node-id="1:485" data-name="icon-badge">
            <div className="relative shrink-0 size-[20px]" data-node-id="1:486" data-name="phone-call">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPhoneCall} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1:488" data-name="step-text">
          <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[20px] w-full" data-node-id="1:489">
            Envio de Dados
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:490">
            Você envia as informações básicas do seu imóvel através do nosso formulário digital.
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start justify-center pt-[24px] relative self-stretch shrink-0" data-node-id="1:491" data-name="step-arrow">
        <div className="relative shrink-0 size-[16px]" data-node-id="1:492" data-name="chevron-right">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronRight} />
        </div>
      </div>
    </div>
  );
}

type ServiceCardProps = {
  className?: string;
  description?: string;
  title?: string;
  icon: string;
  phone?: boolean;
};

function ServiceCard({ className, description = "Descrição do serviço oferecido pela Nexus.", title = "Título do Serviço", icon, phone = false }: ServiceCardProps) {
  return (
    <div className={className || "bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] h-[246px] items-start p-[24px] relative rounded-[8px] w-[230px]"} data-node-id="1:448" data-name="Service Card">
      <div className="bg-[#f5efea] content-stretch flex flex-col items-center justify-center relative rounded-[24px] shrink-0 size-[48px]" data-node-id="1:449" data-name="icon-circle">
        <div className={phone ? "relative shrink-0 size-[20px]" : "relative shrink-0 size-[44px]"}>
          <img alt="" className="absolute block inset-0 max-w-none" src={icon} />
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1:452" data-name="card-content">
        <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.3] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:453">
          {title}
        </p>
        <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:454">
          {description}
        </p>
      </div>
    </div>
  );
}

type ButtonOutlineProps = {
  className?: string;
  label?: string;
};

function ButtonOutline({ className, label = "Button Text" }: ButtonOutlineProps) {
  return (
    <div className={className || "bg-[rgba(0,0,0,0)] border border-[#c8a55c] border-solid content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px]"} data-node-id="1:496" data-name="Button / Outline">
      <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:497">
        {label}
      </p>
    </div>
  );
}

type ButtonGoldProps = {
  className?: string;
  label?: string;
};

function ButtonGold({ className, label = "CTA Text" }: ButtonGoldProps) {
  return (
    <div className={className || "bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px]"} data-node-id="1:494" data-name="Button / Gold">
      <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:495">
        {label}
      </p>
    </div>
  );
}

export default function NexusDesktopLanding() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="1:2" data-name="nexus-desktop-landing">
      <div className="bg-white border-[#eae6e1] border-b border-solid content-stretch flex items-center justify-between px-[80px] py-[24px] relative shrink-0 w-full" data-node-id="1:3" data-name="nav-bar">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:4" data-name="logo-container">
          <div className="bg-[#1a1a1a] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-node-id="1:5" data-name="logo-badge">
            <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[26px] text-center whitespace-nowrap" data-node-id="1:6">
              N
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] relative shrink-0 whitespace-nowrap" data-node-id="1:7" data-name="logo-text">
            <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[18px]" data-node-id="1:8">
              NEXUS
            </p>
            <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[#4a4a4a] text-[8px] uppercase" data-node-id="1:9">
              Consultoria Imobiliária
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[32px] items-center leading-[normal] relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="1:10" data-name="nav-links">
          <p className="font-['Manrope:Bold'] font-bold relative shrink-0 text-[#c8a55c]" data-node-id="1:11">
            Início
          </p>
          <p className="font-['Manrope:Medium'] font-medium relative shrink-0 text-[#1a1a1a]" data-node-id="1:12">
            Locação
          </p>
          <p className="font-['Manrope:Medium'] font-medium relative shrink-0 text-[#1a1a1a]" data-node-id="1:13">
            Proprietários
          </p>
          <p className="font-['Manrope:Medium'] font-medium relative shrink-0 text-[#1a1a1a]" data-node-id="1:14">
            Consultoria
          </p>
          <p className="font-['Manrope:Medium'] font-medium relative shrink-0 text-[#1a1a1a]" data-node-id="1:15">
            Contato
          </p>
        </div>
        <div className="content-stretch flex gap-[18px] items-center relative shrink-0" data-node-id="49:211">
          <div className="content-stretch flex items-center relative shrink-0 w-[132px]" data-node-id="49:210">
            <div className="bg-[#0d5e66] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-bl-[4px] rounded-tl-[4px] shrink-0" data-node-id="1:16" data-name="custom-button">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:17">
                PT
              </p>
            </div>
            <div className="bg-[rgba(200,165,92,0.47)] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-br-[4px] rounded-tr-[4px] shrink-0" data-node-id="49:208" data-name="custom-button">
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="49:209">
                TR
              </p>
            </div>
          </div>
          <div className="bg-[#353535] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="49:206" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="49:207">
              Área do Cliente
            </p>
          </div>
          <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="49:241" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="49:242">
              Tenho um imóvel para alugar
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#faf8f5] content-stretch flex gap-[64px] items-center p-[80px] relative shrink-0 w-full" data-node-id="1:18" data-name="hero-section">
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[624px]" data-node-id="1:19" data-name="hero-left">
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:20" data-name="hero-headline-group">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:21" data-name="eyebrow">
              <div className="h-0 relative shrink-0 w-[24px]" data-node-id="1:22" data-name="Line">
                <div className="absolute inset-[-2px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase whitespace-nowrap" data-node-id="1:23">
                Premium Real Estate em Floripa
              </p>
            </div>
            <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[1.1] min-w-full relative shrink-0 text-[#1a1a1a] text-[54px] w-[min-content]" data-node-id="1:24">
              Locação imobiliária com estratégia em Florianópolis.
            </p>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#4a4a4a] text-[16px] w-[min-content]" data-node-id="1:25">
              Conectamos proprietários exigentes a inquilinos qualificados por meio de um processo rápido, seguro e altamente estruturado. Atendimento boutique focado em agilidade e precisão.
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:26" data-name="hero-actions">
            <ButtonGold className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" label="Quero Alugar meu Imóvel" />
            <ButtonOutline className="bg-[rgba(0,0,0,0)] border border-[#c8a55c] border-solid content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" label="Ver Imóveis Disponíveis" />
          </div>
          <div className="[word-break:break-word] content-stretch flex gap-[48px] items-start leading-[normal] pt-[16px] relative shrink-0 w-full whitespace-nowrap" data-node-id="1:29" data-name="hero-stats">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="1:30" data-name="Frame">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[32px]" data-node-id="1:31">
                +R$ 50M
              </p>
              <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#4a4a4a] text-[12px]" data-node-id="1:32">
                Sob Consultoria
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="1:33" data-name="Frame">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[32px]" data-node-id="1:34">
                100%
              </p>
              <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#4a4a4a] text-[12px]" data-node-id="1:35">
                Processo Digital
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="1:36" data-name="Frame">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[32px]" data-node-id="1:37">
                15 Dias
              </p>
              <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#4a4a4a] text-[12px]" data-node-id="1:38">
                Tempo Médio de Locação
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col h-[540px] items-start overflow-clip relative rounded-[12px] shrink-0 w-[624px]" data-node-id="1:39" data-name="hero-right">
          <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="1:40" data-name="hero-image">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgHeroImage} />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgHeroImage1} />
            </div>
          </div>
          <div className="-translate-x-1/2 absolute h-[15px] left-[calc(50%-0.23px)] top-[499px] w-[69.545px]" data-node-id="49:217">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[80px] h-[1041px] items-center px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="49:157" data-name="consultancy-section">
        <div className="content-stretch flex flex-col gap-[20px] h-[861px] items-start justify-center overflow-clip relative rounded-[12px] shrink-0" data-node-id="49:205">
          <div className="content-stretch flex flex-col h-[420px] items-start overflow-clip relative rounded-[12px] shrink-0 w-[441px]" data-node-id="49:158" data-name="consultancy-left-visual">
            <div className="h-[660px] relative shrink-0 w-[441px]" data-node-id="49:199" data-name="image 1">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[100.15%] left-[-0.05%] max-w-none top-[-10.1%] w-full" src={imgImage1} />
              </div>
            </div>
            <div className="bg-black content-stretch flex flex-[1_0_0] flex-col items-start min-h-px py-[35px] relative w-full" data-node-id="49:159">
              <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="49:160" data-name="premium-room-photo">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[152.2%] left-0 max-w-none top-[-18.06%] w-full" src={imgPremiumRoomPhoto} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[420px] items-start overflow-clip relative rounded-[12px] shrink-0 w-[441px]" data-node-id="49:201" data-name="consultancy-left-visual">
            <div className="h-[660px] relative shrink-0 w-[441px]" data-node-id="49:202" data-name="image 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
            </div>
            <div className="bg-black content-stretch flex flex-[1_0_0] flex-col items-start min-h-px py-[35px] relative w-full" data-node-id="49:203">
              <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="49:204" data-name="premium-room-photo">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[152.2%] left-0 max-w-none top-[-18.06%] w-full" src={imgPremiumRoomPhoto} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[673px]" data-node-id="49:161" data-name="consultancy-right-content">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="49:162" data-name="consultancy-text-block">
            <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase w-full" data-node-id="49:163">
              entenda
            </p>
            <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[40px] w-full" data-node-id="49:164">
              Quem somos?
            </p>
            <div className="font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[#4a4a4a] text-[0px] w-full whitespace-pre-wrap" data-node-id="49:165">
              <p className="font-['Manrope:Bold'] font-bold leading-[1.6] mb-0 text-[15px]">Conectando pessoas, patrimônio e oportunidades.</p>
              <p className="leading-[1.6] mb-0 text-[15px]">​</p>
              <p className="leading-[1.6] mb-0 text-[15px]">{`A Nexus Imóveis & Consultoria Imobiliária nasceu para atuar de forma estratégica no mercado imobiliário de Florianópolis, unindo pessoas, imóveis e oportunidades com segurança, clareza e profissionalismo.`}</p>
              <p className="leading-[1.6] mb-0 text-[15px]">​</p>
              <p className="leading-[1.6] mb-0 text-[15px]">
                Mais do que intermediar negócios, nosso propósito é oferecer uma experiência consultiva, organizada e transparente em cada etapa da jornada imobiliária. Da captação à entrega das chaves.
                <br aria-hidden />
                <br aria-hidden />
              </p>
              <p className="font-['Manrope:Medium'] font-medium leading-[1.6] mb-0 text-[26px]">Kellen Silva</p>
              <p className="font-['Manrope:Bold'] font-bold leading-[1.6] mb-0 text-[15px]">Sócia-fundadora</p>
              <p className="leading-[1.6] mb-0 text-[15px]">​</p>
              <p className="leading-[1.6] mb-0 text-[15px]">Há 7 anos no mercado imobiliário de alto padrão em Florianópolis, Kellen construiu sua trajetória com confiança, transparência e atenção aos detalhes — na venda, locação e avaliação de imóveis.</p>
              <p className="leading-[1.6] mb-0 text-[15px]">Guiada pela fé em Deus, conduz cada negociação com honestidade e cuidado. Foi desse propósito que nasceu a Nexus: uma consultoria que trata patrimônio e confiança com a importância que merecem.</p>
              <p className="leading-[1.6] mb-0 text-[15px]">​</p>
              <p className="font-['Manrope:Bold'] font-bold leading-[1.6] mb-0 text-[15px]">Nosso compromisso</p>
              <p className="leading-[1.6] mb-0 text-[15px]">​</p>
              <p className="font-['Manrope:Bold'] font-bold leading-[1.6] mb-0 text-[15px]">Captação • Venda • Locação • Confiança.</p>
              <p className="leading-[1.6] mb-0 text-[15px]">​</p>
              <p className="leading-[1.6] mb-0 text-[15px]">Trabalhamos com imóveis de médio e alto padrão em Florianópolis, atendendo com o mesmo rigor tanto proprietários quanto quem busca seu próximo lar, incluindo a comunidade internacional que escolheu viver na ilha. Quer vender, alugar ou encontrar o imóvel ideal em Florianópolis?</p>
              <p className="leading-[1.6] text-[15px]">​</p>
            </div>
          </div>
          <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="49:179" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="49:180">{`Fale com a Nexus `}</p>
          </div>
          <div className="absolute bg-[#0d5e66] content-stretch drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] flex items-center justify-center left-[659px] px-[24px] py-[14px] rounded-[4px] top-[-39px]" data-node-id="49:212" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="49:213">{`Fale com a Nexus `}</p>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[64px] items-start px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="1:41" data-name="owners-section">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-node-id="1:42" data-name="owners-header">
          <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase whitespace-nowrap" data-node-id="1:43">
            Serviços Exclusivos
          </p>
          <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[40px] text-center w-[843px]" data-node-id="1:44">
            Seu imóvel merece uma locação bem conduzida
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#4a4a4a] text-[16px] text-center w-[733px]" data-node-id="1:45">
            Analisamos o perfil do imóvel, orientamos o posicionamento e conduzimos a locação com organização, clareza e segurança absoluta.
          </p>
        </div>
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="1:46" data-name="services-grid">
          <ServiceCard icon={serviceIcons[0]} className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] h-[246px] items-start p-[24px] relative rounded-[8px] shrink-0 w-[230px]" description="Avaliação profunda das características físicas, potencial de mercado e público-alvo ideal." title="Análise do Imóvel" />
          <ServiceCard icon={serviceIcons[1]} className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] h-[246px] items-start p-[24px] relative rounded-[8px] shrink-0 w-[230px]" description="Estudo comparativo de mercado para encontrar o valor ótimo de rentabilidade sem ociosidade." title="Posicionamento de Valor" />
          <ServiceCard icon={serviceIcons[2]} className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] h-[246px] items-start p-[24px] relative rounded-[8px] shrink-0 w-[230px]" description="Fotografia profissional e anúncios impulsionados nos portais premium de maior relevância." title="Divulgação Estratégica" />
          <ServiceCard icon={serviceIcons[3]} phone className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] h-[246px] items-start p-[24px] relative rounded-[8px] shrink-0 w-[230px]" description="Triagem rigorosa de interessados, visitas agendadas e conduzidas por consultores experientes." title="Atendimento Especializado" />
          <ServiceCard icon={serviceIcons[4]} className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] h-[246px] items-start p-[24px] relative rounded-[8px] shrink-0 w-[230px]" description="Elaboração segura de contratos e vistorias detalhadas com validade jurídica digital." title="Apoio na Documentação" />
        </div>
      </div>
      <div className="bg-[#faf8f5] content-stretch flex flex-col gap-[64px] items-start px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="1:52" data-name="how-it-works-section">
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-node-id="1:53" data-name="how-it-works-header">
          <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase whitespace-nowrap" data-node-id="1:54">
            Como Funciona
          </p>
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] min-w-full relative shrink-0 text-[#1a1a1a] text-[40px] text-center w-[min-content]" data-node-id="1:55">
            Simples, claro e profissional.
          </p>
          <div className="h-0 relative shrink-0 w-[60px]" data-node-id="1:56" data-name="Line">
            <div className="absolute inset-[-2px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine1} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="1:57" data-name="steps-row">
          <ProcessStep className="content-stretch flex gap-[16px] items-start relative shrink-0 w-[296px]" />
          <ProcessStep className="content-stretch flex gap-[16px] items-start relative shrink-0 w-[296px]" />
          <ProcessStep className="content-stretch flex gap-[16px] items-start relative shrink-0 w-[296px]" />
          <ProcessStep className="content-stretch flex gap-[16px] items-start relative shrink-0 w-[296px]" />
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[80px] items-center px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="1:62" data-name="consultancy-section">
        <div className="content-stretch flex flex-col h-[480px] items-start overflow-clip relative rounded-[12px] shrink-0 w-[624px]" data-node-id="1:63" data-name="consultancy-left-visual">
          <div className="bg-black content-stretch flex flex-[1_0_0] flex-col items-start min-h-px py-[35px] relative w-full" data-node-id="1:64">
            <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="1:65" data-name="premium-room-photo">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[152.2%] left-0 max-w-none top-[-18.06%] w-full" src={imgPremiumRoomPhoto} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[624px]" data-node-id="1:66" data-name="consultancy-right-content">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:67" data-name="consultancy-text-block">
            <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase w-full" data-node-id="1:68">
              Consultoria Imobiliária
            </p>
            <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[40px] w-full" data-node-id="1:69">
              Mais do que anunciar, a Nexus orienta decisões.
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#4a4a4a] text-[15px] w-full" data-node-id="1:70">
              Avaliamos características minuciosas do seu imóvel, as tendências atuais do mercado local, perfil exato do público comprador ou inquilino e definimos a melhor estratégia de apresentação para aumentar suas chances de locação rápida e segura.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:71" data-name="consultancy-checkpoints">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="1:72" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="1:73" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:75">
                Segurança jurídica impecável em todos os contratos
              </p>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="1:76" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="1:77" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:79">
                Vistoria de entrada e saída com laudo fotográfico em alta resolução
              </p>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="1:80" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="1:81" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
              </div>
              <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:83">
                Relatório periódico de desempenho para proprietários parceiros
              </p>
            </div>
          </div>
          <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="1:84" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:85">
              Saiba Mais sobre nossa Consultoria
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[80px] items-center px-[80px] py-[100px] relative shrink-0 w-full" data-node-id="1:97" data-name="coverage-section">
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[624px]" data-node-id="1:98" data-name="coverage-left-content">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:99" data-name="coverage-text-block">
            <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase w-full" data-node-id="1:100">
              Área de Atuação
            </p>
            <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[40px] w-full" data-node-id="1:101">
              Florianópolis e região: as melhores localizações
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#4a4a4a] text-[15px] w-full" data-node-id="1:102">
              Focamos nosso trabalho de assessoria imobiliária nos bairros e praias de alta valorização em Florianópolis. Entendemos as peculiaridades mercadológicas de cada região para garantir negociações seguras e assertivas.
            </p>
          </div>
          <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:103" data-name="neighborhoods">
            <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:104" data-name="Frame">
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:105">
                Jurerê Internacional
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:106" data-name="Frame">
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:107">
                Beira-Mar Norte
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:108" data-name="Frame">
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:109">
                Lagoa da Conceição
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:110" data-name="Frame">
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:111">
                Agronômica
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:112" data-name="Frame">
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:113">
                Novo Campeche
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:114" data-name="Frame">
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:115">
                Cacupé
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col h-[420px] items-start overflow-clip relative rounded-[12px] shrink-0 w-[624px]" data-node-id="1:116" data-name="coverage-right-visual">
          <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="1:117" data-name="florianopolis-aerial">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFlorianopolisAerial} />
          </div>
        </div>
      </div>
      <div className="bg-[#1a1a1a] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1:118" data-name="footer-and-cta-overlap">
        <div className="bg-[#1a1a1a] border-[#eae6e1] border-b border-solid content-stretch flex flex-col items-start p-[80px] relative shrink-0 w-full" data-node-id="1:119" data-name="cta-panel-section">
          <div className="bg-white border border-[#c8a55c] border-solid content-stretch flex items-center justify-between p-[48px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:120" data-name="overlap-card">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[733px]" data-node-id="1:121" data-name="card-copy">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[32px] w-full" data-node-id="1:122">
                Tem um imóvel para alugar em Florianópolis?
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[15px] w-full" data-node-id="1:123">
                Deixe o seu imóvel sob a gestão e consultoria de quem entende o mercado de alto padrão. Faça uma consultoria rápida e receba uma estimativa precisa de posicionamento de valor.
              </p>
            </div>
            <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-node-id="1:124" data-name="card-button-group">
              <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="1:125" data-name="custom-button">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:126">
                  Falar com Consultor
                </p>
              </div>
              <div className="bg-[rgba(0,0,0,0)] border border-[#c8a55c] border-solid content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="1:127" data-name="custom-button">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:128">
                  Envio de Dados Rápido
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[64px] items-start pb-[40px] pt-[80px] px-[80px] relative shrink-0 w-full" data-node-id="1:129" data-name="footer-content">
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="1:130" data-name="footer-columns">
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[405px]" data-node-id="1:131" data-name="foot-col-1">
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:132" data-name="logo-container">
                <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[40px]" data-node-id="1:133" data-name="logo-badge">
                  <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[26px] text-center whitespace-nowrap" data-node-id="1:134">
                    N
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] relative shrink-0 whitespace-nowrap" data-node-id="1:135" data-name="logo-text">
                  <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[18px] text-white" data-node-id="1:136">
                    NEXUS
                  </p>
                  <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[#dfca9c] text-[8px] uppercase" data-node-id="1:137">
                    Consultoria Imobiliária
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#dfca9c] text-[13px] w-[min-content]" data-node-id="1:138">
                Assessoria e consultoria especializada na locação e posicionamento estratégico de ativos residenciais e comerciais premium em Santa Catarina.
              </p>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Regular'] font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[12px] text-white w-full whitespace-nowrap" data-node-id="1:139" data-name="foot-address">
                <p className="opacity-60 relative shrink-0" data-node-id="1:140">
                  Av. Beira-Mar Norte, 1540 - Sala 402
                </p>
                <p className="opacity-60 relative shrink-0" data-node-id="1:141">
                  Centro, Florianópolis - SC, 88015-000
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[normal] relative shrink-0 w-[187px] whitespace-nowrap" data-node-id="1:142" data-name="foot-col-2">
              <p className="font-['Manrope:Bold'] font-bold relative shrink-0 text-[#dfca9c] text-[14px]" data-node-id="1:143">
                Navegação
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white" data-node-id="1:144">
                Início
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white" data-node-id="1:145">
                Locação
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white" data-node-id="1:146">
                Para Proprietários
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white" data-node-id="1:147">
                Consultoria
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white" data-node-id="1:148">
                Fale Conosco
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[296px]" data-node-id="1:149" data-name="foot-col-3">
              <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#dfca9c] text-[14px] whitespace-nowrap" data-node-id="1:150">
                Canais de Contato
              </p>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="1:151" data-name="phone-line">
                <div className="relative shrink-0 size-[14px]" data-node-id="1:152" data-name="phone">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPhone} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Regular'] font-normal leading-[normal] min-w-px opacity-80 relative text-[13px] text-white" data-node-id="1:154">
                  (48) 99123-4567 (WhatsApp)
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="1:155" data-name="email-line">
                <div className="relative shrink-0 size-[14px]" data-node-id="1:156" data-name="mail">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMail} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Regular'] font-normal leading-[normal] min-w-px opacity-80 relative text-[13px] text-white" data-node-id="1:158">
                  contato@nexusimoveis.com.br
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="1:159" data-name="social-line">
                <div className="relative shrink-0 size-[14px]" data-node-id="1:160" data-name="instagram">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInstagram} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Regular'] font-normal leading-[normal] min-w-px opacity-80 relative text-[13px] text-white" data-node-id="1:162">
                  @nexus.imobiliaria
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[296px]" data-node-id="1:163" data-name="foot-col-4">
              <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#dfca9c] text-[14px] whitespace-nowrap" data-node-id="1:164">{`Agilidade & Organização`}</p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.6] min-w-full opacity-60 relative shrink-0 text-[13px] text-white w-[min-content]" data-node-id="1:165">
                Garantimos um processo inteiramente digitalizado, desde a assinatura do contrato de locação até a vistoria de entrada do imóvel, reduzindo o tempo de fechamento e mantendo a segurança jurídica.
              </p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="1:166" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine2} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular'] font-normal items-center justify-between leading-[normal] relative shrink-0 text-[12px] text-white w-full whitespace-nowrap" data-node-id="1:167" data-name="footer-bottom-row">
            <p className="opacity-40 relative shrink-0" data-node-id="1:168">{`© 2025 Nexus Imóveis & Consultoria Imobiliária. Todos os direitos reservados. CRECI/SC 1245-J.`}</p>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-node-id="1:169" data-name="footer-policy-links">
              <p className="opacity-40 relative shrink-0" data-node-id="1:170">
                Políticas de Privacidade
              </p>
              <p className="opacity-40 relative shrink-0" data-node-id="1:171">
                Termos de Uso
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
