import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p0annkkat.css';
import '../../css/z/z3w_pms2m.css';
import '../../css/r/rg0sfwb7s.css';
import '../../css/m/mluvlsbmm.css';
import '../../css/u/u3uomh7hv.css';
import '../../css/v/v-d82cgwq.css';
import '../../css/c/czjycpb5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="p0annkkat"/><path class="z3w_pms2m"/><path class="rg0sfwb7s"/><path class="mluvlsbmm"/><path class="u3uomh7hv"/><path class="v-d82cgwq"/><path class="czjycpb5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-candlestick"} {...others} />);
}

export default Component;
