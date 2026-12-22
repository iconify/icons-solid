import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w9ek_bcpv.css';
import '../../css/t/ty8dyqz9f.css';
import '../../css/q/q_0bt8tms.css';
import '../../css/m/mdrijj-6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="w9ek_bcpv"/><path class="ty8dyqz9f"/><path class="q_0bt8tms"/><path class="mdrijj-6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:stamp"} {...others} />);
}

export default Component;
