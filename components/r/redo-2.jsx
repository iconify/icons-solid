import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jih175bnm.css';
import '../../css/k/kmymwgyxr.css';
import '../../css/g/g099dcb_t.css';
import '../../css/w/w8ezmwb4h.css';
import '../../css/l/lml5cf3fc.css';
import '../../css/j/j9nd6jblm.css';
import '../../css/t/tgcbv6bbo.css';
import '../../css/m/mseh8p2se.css';
import '../../css/m/m3c4scfay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jih175bnm wm-shadow"/><path class="kmymwgyxr wm-shadow"/><path class="g099dcb_t"/><path class="w8ezmwb4h"/><path class="lml5cf3fc"/><path class="j9nd6jblm"/><path class="tgcbv6bbo wm-shine"/><path class="mseh8p2se wm-shine"/><path class="m3c4scfay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:redo-2"} {...others} />);
}

export default Component;
