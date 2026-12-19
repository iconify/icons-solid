import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dnjcgwbdy.css';
import '../../css/c/c1czlibto.css';
import '../../css/l/lspbiibja.css';
import '../../css/m/mwi_fgr0s.css';
import '../../css/f/fsari1bel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dnjcgwbdy"/><path class="c1czlibto"/><path class="lspbiibja"/><path class="mwi_fgr0s"/><path class="fsari1bel"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb-bold"} {...others} />);
}

export default Component;
