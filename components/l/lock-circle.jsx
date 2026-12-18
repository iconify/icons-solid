import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kxp3vhz1t.css';
import '../../css/s/sty5l2-zz.css';
import '../../css/k/kz55g1boh.css';
import '../../css/q/q5rhjrbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="kxp3vhz1t"/><path class="sty5l2-zz"/><path class="kz55g1boh"/><path class="q5rhjrbrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lock-circle"} {...others} />);
}

export default Component;
