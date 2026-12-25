/**
 * `tests/fixtures/preview.tsx` do repo Muowl/cadenza, anotado com os papéis de
 * sintaxe do tema. Reproduz a tokenização de `assets/preview-cadenza.png`; as
 * cores saem de `--syn-*`, nunca daqui.
 *
 * Marcação: `‹papel:texto›`. O que fica fora é pontuação.
 */
const source = `‹comment:// Encore: replays the last track when the crowd asks for more›
‹storage:import› { ‹variable:useState› } ‹storage:from› ‹string:"react"›;
‹storage:import type› { ‹variable:Track› } ‹storage:from› ‹string:"./types"›;

‹storage:const› ‹variable:MAX_ENCORES› = ‹number:3›;

‹storage:interface› ‹type:EncoreProps› {
  ‹property:setlist›: ‹type:Track›‹type:[]›;
  ‹function:onFinish›?: ‹type:(›‹parameter:rounds›: ‹type:number›‹type:)› => ‹type:void›;
}

‹storage:export function› ‹function:Encore›(‹type:{› ‹parameter:setlist›, ‹parameter:onFinish› ‹type:}›: ‹type:EncoreProps›) {
  ‹storage:const› ‹type:[›‹variable:round›, ‹variable:setRound›‹type:]› = ‹function:useState›‹type:(›‹number:0›‹type:)›;
  ‹storage:const› ‹variable:next› = ‹variable:setlist›.‹function:at›‹type:(›-‹number:1›‹type:)› ?? ‹constant:null›;

  ‹keyword:if› ‹type:(›‹variable:round› >= ‹variable:MAX_ENCORES›‹type:)› ‹type:{›
    ‹function:onFinish›?.‹function:(›‹variable:round›‹function:)›;
    ‹keyword:return› ‹constant:null›;
  ‹type:}›

  ‹keyword:return› ‹type:(›
    <‹tag:section› ‹attribute:className›=‹string:"stage"› ‹attribute:data-round›=‹function:{›‹variable:round›‹function:}›>
      <‹tag:h2›>‹function:{›‹string:\`Encore #›‹interpolation:\${›‹variable:round› + ‹number:1›‹interpolation:}›‹escape:\\n›‹string:\`›‹function:}›</‹tag:h2›>
      <‹type:Button› ‹attribute:onClick›=‹function:{›() => ‹function:setRound›(‹variable:round› + ‹number:1›)‹function:}› ‹attribute:disabled›=‹function:{›!‹variable:next›‹function:}›>
        ‹variable:Play› ‹function:{›‹variable:next›?.‹property:title› ?? ‹string:"silence"›‹function:}›
      </‹type:Button›>
    </‹tag:section›>
  ‹type:)›;
}`;

export const sampleFile = 'Encore.tsx';

export const sampleLines: { role: string; text: string }[][] = source.split('\n').map((line) =>
  line
    .split(/(‹[a-z]+:[^›]*›)/)
    .filter(Boolean)
    .map((part) => {
      const token = /^‹([a-z]+):([^›]*)›$/.exec(part);
      return token ? { role: token[1], text: token[2] } : { role: 'punctuation', text: part };
    }),
);
