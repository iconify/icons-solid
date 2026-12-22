import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/m/m-hh-gbwn.css';
import '../../css/x/xxd3wlb-g.css';
import '../../css/r/rwqpnkb_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="m-hh-gbwn"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="xxd3wlb-g"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="rwqpnkb_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bell-circle"} {...others} />);
}

export default Component;
