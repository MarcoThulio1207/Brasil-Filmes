# Imagens do simulador

Geradas com a ferramenta integrada imagegen. Imagens ilustrativas, sem associação a fabricantes.

Arquivos finais: `simulator-sedan.png`, `simulator-suv.png`, `simulator-sport.png`, `simulator-truck.png`, `simulator-compact.png` e `simulator-cuv.png`.

## Prompt usado em cada imagem

Create one photorealistic automotive configurator product image of a silver SUBJECT. Single car, front three-quarter view, nose facing LEFT, visible driver side extending RIGHT. White seamless studio background, soft contact shadow, realistic alloy wheels, detailed metallic silver body. Entire vehicle centered with generous 8 percent white margins. Landscape 1536x1024. Clear untinted windows with visible dark seats and pale reflections, window boundaries crisp for later tint overlays. No people, no writing, no logos, no watermark. Match premium automotive window-film simulator catalog photography. Save image for project asset KEY.

| KEY | SUBJECT |
| --- | --- |
| sedan | modern sleek four door sedan |
| suv | boxy tall luxury off-road SUV |
| sport | low rear-engine two door sports coupe |
| truck | large four door crew cab pickup truck |
| compact | compact five door hatchback |
| cuv | modern midsize crossover SUV |

As máscaras em `js/simulator.js` usam as coordenadas originais de 1536 × 1024 e preservam as colunas e os retrovisores. Ao substituir uma foto, redesenhe suas máscaras. O vidro traseiro é exibido numa vista esquemática complementar porque não fica visível neste ângulo.
