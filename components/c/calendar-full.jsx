import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/n/nd8a-8_8e.css';
import '../../css/t/tgl27kbuy.css';
import '../../css/d/d6kelkb8i.css';
import '../../css/l/lspnvrbxu.css';
import '../../css/l/le-xjm5ug.css';
import '../../css/m/m3eju-cko.css';
import '../../css/c/cy76vzbtc.css';
import '../../css/h/hiuijzlid.css';
import '../../css/n/n1shjubni.css';
import '../../css/j/jsx9ilbwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="nd8a-8_8e"/><path class="tgl27kbuy"/><path class="d6kelkb8i"/><path class="lspnvrbxu"/><path class="le-xjm5ug"/><path class="m3eju-cko"/><path class="cy76vzbtc"/><path class="hiuijzlid"/><path class="n1shjubni"/><path class="jsx9ilbwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:calendar-full"} {...others} />);
}

export default Component;
