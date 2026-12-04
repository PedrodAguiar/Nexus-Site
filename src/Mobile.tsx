import React from "react";

const imgHeroImage = "/assets/9bed3be6-25d1-49db-8c2f-f44edb3bb0b5.png";
const imgHeroImage1 = "/assets/f1e703cd-b6db-46fb-9083-5424131ef0ef.png";
const imgFotografia = "/assets/770abdbd-8d79-4a8b-90d1-c17f642e59ae.png";
const imgFotografia1 = "/assets/8a946c96-41e3-489a-8509-c3ca7fb67b54.png";
const imgPremiumRoomPhoto = "/assets/f3c9c000-9f97-4cc2-9917-f2a6fa1f693d.png";
const imgFlorianopolisAerial = "/assets/6d6b13f9-fa4b-4a82-a9ff-f176ea8dbabb.png";
const imgMenu = "/assets/e7c5fe02-d47c-4640-acc8-4abdfd263049.svg";
const imgLine = "/assets/8c731f67-7762-403f-b430-dffb907a1948.svg";
const imgIconCircle = "/assets/ae9c291e-9b11-4fe9-b951-365346d91488.svg";
const imgIconCircle1 = "/assets/3f6368b5-c12c-4fbd-bb53-3abf49b987c7.svg";
const imgIconCircle2 = "/assets/b9189281-a228-49e1-af55-06c4dffefa93.svg";
const imgServicePhone = "/assets/1ec2e17b-7b7f-4942-941e-3084a1c23672.svg";
const imgIconCircle4 = "/assets/99dd2df7-4d98-4e8a-bbd4-5f4b9c74528c.svg";
const imgLine1 = "/assets/7a9394a7-dff4-4dc2-8eec-ac8d897829ce.svg";
const imgIconBadge = "/assets/8fb1fd09-475c-4060-976b-ab9a110e7089.svg";
const imgIconBadge1 = "/assets/d3142a6b-d780-48ed-ac5e-70302f1697ce.svg";
const imgIconBadge2 = "/assets/da4a9568-4161-418a-bc46-218bfefefa88.svg";
const imgIconBadge3 = "/assets/b0cb56fb-6299-4ace-aec7-633e7c8229f4.svg";
const imgVector = "/assets/0e5ff6b2-6608-45a0-a1e4-f2fc03d47def.svg";
const imgVector1 = "/assets/bd8483ee-788b-4dd2-9c76-dccf69a09cca.svg";
const imgVector2 = "/assets/9d320122-e76f-4ff4-97b1-a1c51a4f0d73.svg";
const imgVector3 = "/assets/1f095b8e-042e-4b2c-9539-56323349a0a3.svg";
const imgLine2 = "/assets/13be8ad5-ddab-4990-8327-3d8ef8512771.svg";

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

export default function NexusMobileLanding() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="1:172" data-name="nexus-mobile-landing">
      <div className="bg-white border-[#eae6e1] border-b border-solid content-stretch flex items-center justify-between px-[20px] py-[16px] relative shrink-0 w-full" data-node-id="1:173" data-name="nav-bar">
        <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="1:174" data-name="logo-container">
          <div className="bg-[#1a1a1a] content-stretch flex flex-col items-center justify-center relative rounded-[6px] shrink-0 size-[34px]" data-node-id="1:175" data-name="logo-badge">
            <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[22px] whitespace-nowrap" data-node-id="1:176">
              N
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] relative shrink-0 whitespace-nowrap" data-node-id="1:177" data-name="logo-text">
            <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[15px]" data-node-id="1:178">
              NEXUS
            </p>
            <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[#4a4a4a] text-[7px] uppercase" data-node-id="1:179">
              Consultoria Imobiliária
            </p>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-node-id="1:180" data-name="hamburger-button">
          <div className="relative shrink-0 size-[24px]" data-node-id="1:181" data-name="menu">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
          </div>
        </div>
      </div>
      <div className="bg-[#faf8f5] content-stretch flex flex-col gap-[32px] items-start pb-[48px] pt-[40px] px-[20px] relative shrink-0 w-full" data-node-id="1:183" data-name="hero-section">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:184" data-name="hero-headline-group">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:185" data-name="eyebrow">
            <div className="h-0 relative shrink-0 w-[16px]" data-node-id="1:186" data-name="Line">
              <div className="absolute inset-[-2px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[11px] uppercase whitespace-nowrap" data-node-id="1:187">
              Premium Real Estate em Floripa
            </p>
          </div>
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[1.15] min-w-full relative shrink-0 text-[#1a1a1a] text-[36px] w-[min-content]" data-node-id="1:188">
            Locação imobiliária com estratégia em Florianópolis.
          </p>
        </div>
        <div className="content-stretch flex h-[240px] items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="1:189" data-name="hero-image-wrapper">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="1:190" data-name="hero-image">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgHeroImage} />
              <img alt="" className="absolute max-w-none object-cover size-full" src={imgHeroImage1} />
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#4a4a4a] text-[14px] w-full" data-node-id="1:191">
          Conectamos proprietários exigentes a inquilinos qualificados por meio de um processo rápido, seguro e altamente estruturado. Atendimento boutique focado em agilidade e precisão.
        </p>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:192" data-name="hero-actions">
          <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" data-node-id="1:193" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:194">
              Quero Alugar meu Imóvel
            </p>
          </div>
          <div className="bg-[#353535] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" data-node-id="49:243" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="49:244">
              Área do Cliente
            </p>
          </div>
          <div className="bg-[rgba(0,0,0,0)] border border-[#c8a55c] border-solid content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" data-node-id="1:195" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:196">
              Ver Imóveis Disponíveis
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] border-[#eae6e1] border-solid border-t content-stretch flex flex-col gap-[20px] items-start leading-[normal] pt-[16px] relative shrink-0 w-full whitespace-nowrap" data-node-id="1:197" data-name="hero-stats">
          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-node-id="1:198" data-name="Frame">
            <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[28px]" data-node-id="1:199">
              +R$ 50M
            </p>
            <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#4a4a4a] text-[13px]" data-node-id="1:200">
              Sob Consultoria
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-node-id="1:201" data-name="Frame">
            <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[28px]" data-node-id="1:202">
              100%
            </p>
            <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#4a4a4a] text-[13px]" data-node-id="1:203">
              Processo Digital
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-node-id="1:204" data-name="Frame">
            <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[#1a1a1a] text-[28px]" data-node-id="1:205">
              15 Dias
            </p>
            <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#4a4a4a] text-[13px]" data-node-id="1:206">
              Tempo Médio de Locação
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[32px] items-start overflow-clip pb-[40px] pt-[32px] px-[24px] relative shrink-0 w-[390px]" data-node-id="51:183" data-name="Consultoria imobiliária — Mobile">
        <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="51:184" data-name="Contato">
          <div className="bg-[#0d5e66] content-stretch flex h-[48px] items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0" data-node-id="51:185" data-name="Fale com a Nexus">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="I51:185;1:495">{`Fale com a Nexus `}</p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-bold gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="51:187" data-name="Apresentação">
          <p className="font-['Manrope:Bold'] leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] tracking-[2px] uppercase w-full" data-node-id="51:188">
            entenda
          </p>
          <p className="font-['Cormorant_Garamond:Bold'] leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[36px] w-full" data-node-id="51:189">
            Quem somos?
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[326px] items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="51:190" data-name="Retrato de Kellen Silva">
          <div className="h-[513px] relative shrink-0 w-full" data-node-id="51:191" data-name="Fotografia">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[100.15%] left-[-0.05%] max-w-none top-[-10.1%] w-full" src={imgFotografia} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[1.6] overflow-clip relative shrink-0 text-[#4a4a4a] text-[15px] w-full" data-node-id="51:192" data-name="Sobre a Nexus">
          <p className="font-['Manrope:Bold'] font-bold relative shrink-0 w-full" data-node-id="51:193">
            Conectando pessoas, patrimônio e oportunidades.
          </p>
          <p className="font-['Manrope:Regular'] font-normal relative shrink-0 w-full" data-node-id="51:194">{`A Nexus Imóveis & Consultoria Imobiliária nasceu para atuar de forma estratégica no mercado imobiliário de Florianópolis, unindo pessoas, imóveis e oportunidades com segurança, clareza e profissionalismo.`}</p>
          <p className="font-['Manrope:Regular'] font-normal relative shrink-0 w-full" data-node-id="51:195">
            Mais do que intermediar negócios, nosso propósito é oferecer uma experiência consultiva, organizada e transparente em cada etapa da jornada imobiliária. Da captação à entrega das chaves.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="51:196" data-name="Sócia-fundadora">
          <div className="content-stretch flex flex-col h-[326px] items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="51:197" data-name="Kellen Silva em atendimento">
            <div className="h-[513px] relative shrink-0 w-full" data-node-id="51:198" data-name="Fotografia">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFotografia1} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 text-[#4a4a4a] w-full" data-node-id="51:199" data-name="Identificação">
            <p className="font-['Manrope:Medium'] font-medium leading-[1.3] relative shrink-0 text-[26px] w-full" data-node-id="51:200">
              Kellen Silva
            </p>
            <p className="font-['Manrope:Bold'] font-bold leading-[1.6] relative shrink-0 text-[15px] w-full" data-node-id="51:201">
              Sócia-fundadora
            </p>
          </div>
          <div className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[#4a4a4a] text-[15px] w-full" data-node-id="51:202">
            <p className="leading-[1.6] mb-0">Há 7 anos no mercado imobiliário de alto padrão em Florianópolis, Kellen construiu sua trajetória com confiança, transparência e atenção aos detalhes — na venda, locação e avaliação de imóveis.</p>
            <p className="leading-[1.6]">Guiada pela fé em Deus, conduz cada negociação com honestidade e cuidado. Foi desse propósito que nasceu a Nexus: uma consultoria que trata patrimônio e confiança com a importância que merecem.</p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[1.6] overflow-clip relative shrink-0 text-[#4a4a4a] text-[15px] w-full" data-node-id="51:203" data-name="Nosso compromisso">
          <p className="font-['Manrope:Bold'] font-bold relative shrink-0 w-full" data-node-id="51:204">
            Nosso compromisso
          </p>
          <p className="font-['Manrope:Bold'] font-bold relative shrink-0 w-full" data-node-id="51:205">
            Captação • Venda • Locação • Confiança.
          </p>
          <p className="font-['Manrope:Regular'] font-normal relative shrink-0 w-full" data-node-id="51:206">
            Trabalhamos com imóveis de médio e alto padrão em Florianópolis, atendendo com o mesmo rigor tanto proprietários quanto quem busca seu próximo lar, incluindo a comunidade internacional que escolheu viver na ilha. Quer vender, alugar ou encontrar o imóvel ideal em Florianópolis?
          </p>
        </div>
        <ButtonGold className="bg-[#c8a55c] content-stretch flex h-[48px] items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" label="Fale com a Nexus " />
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[40px] items-start px-[20px] py-[56px] relative shrink-0 w-full" data-node-id="1:207" data-name="owners-section">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center relative shrink-0 text-center w-full" data-node-id="1:208" data-name="owners-header">
          <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase w-full" data-node-id="1:209">
            Serviços Exclusivos
          </p>
          <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[28px] w-full" data-node-id="1:210">
            Seu imóvel merece uma locação bem conduzida
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[14px] w-full" data-node-id="1:211">
            Analisamos o perfil do imóvel, orientamos o posicionamento e conduzimos a locação com organização, clareza e segurança absoluta.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:212" data-name="services-stack">
          <div className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:213" data-name="service-card">
            <div className="relative shrink-0 size-[44px]" data-node-id="1:214" data-name="icon-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCircle} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:216" data-name="card-content">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:217">
                Análise do Imóvel
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:218">
                Avaliação profunda das características físicas, potencial de mercado e público-alvo ideal.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:219" data-name="service-card">
            <div className="relative shrink-0 size-[44px]" data-node-id="1:220" data-name="icon-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCircle1} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:222" data-name="card-content">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:223">
                Posicionamento de Valor
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:224">
                Estudo comparativo de mercado para encontrar o valor ótimo de rentabilidade sem ociosidade.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:225" data-name="service-card">
            <div className="relative shrink-0 size-[44px]" data-node-id="1:226" data-name="icon-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCircle2} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:228" data-name="card-content">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:229">
                Divulgação Estratégica
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:230">
                Fotografia profissional e anúncios impulsionados nos portais premium de maior relevância.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:231" data-name="service-card">
            <div className="bg-[#f5efea] content-stretch flex items-center justify-center relative rounded-[24px] shrink-0 size-[44px]" data-node-id="1:232" data-name="icon-circle">
              <img alt="" src={imgServicePhone} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:234" data-name="card-content">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:235">
                Atendimento Especializado
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:236">
                Triagem rigorosa de interessados, visitas agendadas e conduzidas por consultores experientes.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#eae6e1] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:237" data-name="service-card">
            <div className="relative shrink-0 size-[44px]" data-node-id="1:238" data-name="icon-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCircle4} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:240" data-name="card-content">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:241">
                Apoio na Documentação
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:242">
                Elaboração segura de contratos e vistorias detalhadas com validade jurídica digital.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#faf8f5] content-stretch flex flex-col gap-[40px] items-start px-[20px] py-[56px] relative shrink-0 w-full" data-node-id="1:243" data-name="how-it-works-section">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="1:244" data-name="how-it-works-header">
          <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] min-w-full relative shrink-0 text-[#c8a55c] text-[12px] text-center uppercase w-[min-content]" data-node-id="1:245">
            Como Funciona
          </p>
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] min-w-full relative shrink-0 text-[#1a1a1a] text-[28px] text-center w-[min-content]" data-node-id="1:246">
            Simples, claro e profissional.
          </p>
          <div className="h-0 relative shrink-0 w-[40px]" data-node-id="1:247" data-name="Line">
            <div className="absolute inset-[-2px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine1} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="1:248" data-name="steps-column">
          <div className="border-[#eae6e1] border-b border-solid content-stretch flex flex-col gap-[12px] items-start pb-[20px] relative shrink-0 w-full" data-node-id="1:249" data-name="process-step">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1:250" data-name="step-top">
              <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[normal] relative shrink-0 text-[#a68538] text-[32px] whitespace-nowrap" data-node-id="1:251">
                01
              </p>
              <div className="relative shrink-0 size-[44px]" data-node-id="1:252" data-name="icon-badge">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBadge} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:254" data-name="step-text">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:255">
                Envio de Dados
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:256">
                Você envia as informações básicas do seu imóvel através do nosso formulário digital.
              </p>
            </div>
          </div>
          <div className="border-[#eae6e1] border-b border-solid content-stretch flex flex-col gap-[12px] items-start pb-[20px] relative shrink-0 w-full" data-node-id="1:257" data-name="process-step">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1:258" data-name="step-top">
              <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[normal] relative shrink-0 text-[#a68538] text-[32px] whitespace-nowrap" data-node-id="1:259">
                02
              </p>
              <div className="relative shrink-0 size-[44px]" data-node-id="1:260" data-name="icon-badge">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBadge1} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:262" data-name="step-text">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:263">
                Análise Inicial
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:264">
                Fazemos um estudo do potencial do seu imóvel com base na nossa inteligência de mercado.
              </p>
            </div>
          </div>
          <div className="border-[#eae6e1] border-b border-solid content-stretch flex flex-col gap-[12px] items-start pb-[20px] relative shrink-0 w-full" data-node-id="1:265" data-name="process-step">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1:266" data-name="step-top">
              <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[normal] relative shrink-0 text-[#a68538] text-[32px] whitespace-nowrap" data-node-id="1:267">
                03
              </p>
              <div className="relative shrink-0 size-[44px]" data-node-id="1:268" data-name="icon-badge">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBadge2} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:270" data-name="step-text">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:271">
                Melhor Posicionamento
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:272">
                Definimos juntos o melhor plano estratégico para encontrar o inquilino ideal.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:273" data-name="process-step">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="1:274" data-name="step-top">
              <p className="[word-break:break-word] font-['Cormorant_Garamond:Light'] font-light leading-[normal] relative shrink-0 text-[#a68538] text-[32px] whitespace-nowrap" data-node-id="1:275">
                04
              </p>
              <div className="relative shrink-0 size-[44px]" data-node-id="1:276" data-name="icon-badge">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBadge3} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="1:278" data-name="step-text">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[18px] w-full" data-node-id="1:279">
                Início da Captação
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:280">
                Iniciamos as ações profissionais e o agendamento de visitas com segurança digital.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[24px] items-start px-[20px] py-[56px] relative shrink-0 w-full" data-node-id="1:281" data-name="consultancy-section">
        <div className="content-stretch flex h-[220px] items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="1:282" data-name="consultancy-left-visual">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="1:283" data-name="premium-room-photo">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPremiumRoomPhoto} />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="1:284" data-name="consultancy-right-content">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:285" data-name="consultancy-text-block">
            <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase w-full" data-node-id="1:286">
              Consultoria Imobiliária
            </p>
            <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[28px] w-full" data-node-id="1:287">
              Mais do que anunciar, a Nexus orienta decisões.
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#4a4a4a] text-[14px] w-full" data-node-id="1:288">
              Avaliamos características minuciosas do seu imóvel, as tendências atuais do mercado local, perfil exato do público comprador ou inquilino e definimos a melhor estratégia de apresentação para aumentar suas chances de locação rápida e segura.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="1:289" data-name="consultancy-checkpoints">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-node-id="1:290" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="1:291" data-name="Vector">
                <div className="absolute inset-[-7.14%_-7.14%_-12.61%_-7.14%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[normal] min-w-px relative text-[#1a1a1a] text-[13px]" data-node-id="1:292">
                Segurança jurídica impecável em todos os contratos
              </p>
            </div>
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-node-id="1:293" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="1:294" data-name="Vector">
                <div className="absolute inset-[-7.14%_-7.14%_-12.61%_-7.14%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[normal] min-w-px relative text-[#1a1a1a] text-[13px]" data-node-id="1:295">
                Vistoria de entrada e saída com laudo fotográfico em alta resolução
              </p>
            </div>
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-node-id="1:296" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="1:297" data-name="Vector">
                <div className="absolute inset-[-7.14%_-7.14%_-12.61%_-7.14%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:SemiBold'] font-semibold leading-[normal] min-w-px relative text-[#1a1a1a] text-[13px]" data-node-id="1:298">
                Relatório periódico de desempenho para proprietários parceiros
              </p>
            </div>
          </div>
          <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" data-node-id="1:299" data-name="custom-button">
            <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:300">
              Saiba Mais sobre nossa Consultoria
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[32px] items-start px-[20px] py-[56px] relative shrink-0 w-full" data-node-id="1:377" data-name="coverage-section">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:378" data-name="coverage-text-block">
          <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#c8a55c] text-[12px] uppercase w-full" data-node-id="1:379">
            Área de Atuação
          </p>
          <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[28px] w-full" data-node-id="1:380">
            Florianópolis e região: as melhores localizações
          </p>
          <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#4a4a4a] text-[14px] w-full" data-node-id="1:381">
            Focamos nosso trabalho de assessoria imobiliária nos bairros e praias de alta valorização em Florianópolis. Entendemos as peculiaridades mercadológicas de cada região para garantir negociações seguras e assertivas.
          </p>
        </div>
        <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-node-id="1:382" data-name="neighborhoods">
          <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:383" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:384">
              Jurerê Internacional
            </p>
          </div>
          <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:385" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:386">
              Beira-Mar Norte
            </p>
          </div>
          <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:387" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:388">
              Lagoa da Conceição
            </p>
          </div>
          <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:389" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:390">
              Agronômica
            </p>
          </div>
          <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:391" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:392">
              Novo Campeche
            </p>
          </div>
          <div className="bg-[#faf8f5] border border-[#eae6e1] border-solid content-stretch flex items-start px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-node-id="1:393" data-name="Frame">
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1a1a1a] text-[13px] whitespace-nowrap" data-node-id="1:394">
              Cacupé
            </p>
          </div>
        </div>
        <div className="content-stretch flex h-[220px] items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="1:395" data-name="coverage-right-visual">
          <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="1:396" data-name="florianopolis-aerial">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFlorianopolisAerial} />
          </div>
        </div>
      </div>
      <div className="bg-[#1a1a1a] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1:397" data-name="footer-and-cta-overlap">
        <div className="border-[#eae6e1] border-b border-solid content-stretch flex flex-col items-start px-[20px] py-[40px] relative shrink-0 w-full" data-node-id="1:398" data-name="cta-panel-section">
          <div className="bg-white border border-[#c8a55c] border-solid content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:399" data-name="overlap-card">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="1:400" data-name="card-copy">
              <p className="font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[22px] w-full" data-node-id="1:401">
                Tem um imóvel para alugar em Florianópolis?
              </p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#4a4a4a] text-[13px] w-full" data-node-id="1:402">
                Deixe o seu imóvel sob a gestão e consultoria de quem entende o mercado de alto padrão. Faça uma consultoria rápida e receba uma estimativa precisa de posicionamento de valor.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:403" data-name="card-button-group">
              <div className="bg-[#c8a55c] content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" data-node-id="1:404" data-name="custom-button">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:405">
                  Falar com Consultor
                </p>
              </div>
              <div className="bg-[rgba(0,0,0,0)] border border-[#c8a55c] border-solid content-stretch flex items-center justify-center px-[24px] py-[14px] relative rounded-[4px] shrink-0 w-full" data-node-id="1:406" data-name="custom-button">
                <p className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" data-node-id="1:407">
                  Envio de Dados Rápido
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[40px] items-start pb-[40px] pt-[48px] px-[20px] relative shrink-0 w-full" data-node-id="1:408" data-name="footer-content">
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-node-id="1:409" data-name="footer-columns">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:410" data-name="foot-col-1">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="1:411" data-name="logo-container">
                <div className="bg-white content-stretch flex flex-col items-center justify-center relative rounded-[6px] shrink-0 size-[34px]" data-node-id="1:412" data-name="logo-badge">
                  <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold'] font-bold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[22px] whitespace-nowrap" data-node-id="1:413">
                    N
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] relative shrink-0 whitespace-nowrap" data-node-id="1:414" data-name="logo-text">
                  <p className="font-['Cormorant_Garamond:Bold'] font-bold relative shrink-0 text-[15px] text-white" data-node-id="1:415">
                    NEXUS
                  </p>
                  <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[#dfca9c] text-[7px] uppercase" data-node-id="1:416">
                    Consultoria Imobiliária
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#dfca9c] text-[13px] w-[min-content]" data-node-id="1:417">
                Assessoria e consultoria especializada na locação e posicionamento estratégico de ativos residenciais e comerciais premium em Santa Catarina.
              </p>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Regular'] font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[13px] text-white w-full" data-node-id="1:418" data-name="foot-address">
                <p className="opacity-60 relative shrink-0 w-full" data-node-id="1:419">
                  Av. Beira-Mar Norte, 1540 - Sala 402
                </p>
                <p className="opacity-60 relative shrink-0 w-full" data-node-id="1:420">
                  Centro, Florianópolis - SC, 88015-000
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] relative shrink-0 w-full" data-node-id="1:421" data-name="foot-col-2">
              <p className="font-['Manrope:Bold'] font-bold relative shrink-0 text-[#dfca9c] text-[14px] w-full" data-node-id="1:422">
                Navegação
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white w-full" data-node-id="1:423">
                Início
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white w-full" data-node-id="1:424">
                Locação
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white w-full" data-node-id="1:425">
                Para Proprietários
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white w-full" data-node-id="1:426">
                Consultoria
              </p>
              <p className="font-['Manrope:Regular'] font-normal opacity-80 relative shrink-0 text-[13px] text-white w-full" data-node-id="1:427">
                Fale Conosco
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="1:428" data-name="foot-col-3">
              <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#dfca9c] text-[14px] w-full" data-node-id="1:429">
                Canais de Contato
              </p>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="1:430" data-name="phone-line">
                <div className="relative shrink-0 size-[14px]" data-node-id="1:431" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Regular'] font-normal leading-[normal] min-w-px opacity-80 relative text-[13px] text-white" data-node-id="1:432">
                  (48) 99123-4567 (WhatsApp)
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="1:433" data-name="email-line">
                <div className="relative shrink-0 size-[14px]" data-node-id="1:434" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Regular'] font-normal leading-[normal] min-w-px opacity-80 relative text-[13px] text-white" data-node-id="1:435">
                  contato@nexusimoveis.com.br
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="1:436" data-name="social-line">
                <div className="relative shrink-0 size-[14px]" data-node-id="1:437" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Regular'] font-normal leading-[normal] min-w-px opacity-80 relative text-[13px] text-white" data-node-id="1:438">
                  @nexus.imobiliaria
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="1:439" data-name="foot-col-4">
              <p className="font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#dfca9c] text-[14px] w-full" data-node-id="1:440">{`Agilidade & Organização`}</p>
              <p className="font-['Manrope:Regular'] font-normal leading-[1.6] opacity-60 relative shrink-0 text-[13px] text-white w-full" data-node-id="1:441">
                Garantimos um processo inteiramente digitalizado, desde a assinatura do contrato de locação até a vistoria de entrada do imóvel, reduzindo o tempo de fechamento e mantendo a segurança jurídica.
              </p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="1:442" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine2} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Manrope:Regular'] font-normal gap-[16px] items-start leading-[normal] relative shrink-0 text-[11px] text-white w-full" data-node-id="1:443" data-name="footer-bottom-row">
            <p className="min-w-full opacity-40 relative shrink-0 w-[min-content]" data-node-id="1:444">{`© 2025 Nexus Imóveis & Consultoria Imobiliária. Todos os direitos reservados. CRECI/SC 1245-J.`}</p>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 whitespace-nowrap" data-node-id="1:445" data-name="footer-policy-links">
              <p className="opacity-40 relative shrink-0" data-node-id="1:446">
                Políticas de Privacidade
              </p>
              <p className="opacity-40 relative shrink-0" data-node-id="1:447">
                Termos de Uso
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
