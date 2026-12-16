import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q_xl4cv9o.css';
import '../../css/s/s000cieiu.css';
import '../../css/q/qxemtpr6f.css';
import '../../css/w/w6brq4-ss.css';
import '../../css/y/ywgot6btj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="q_xl4cv9o wm-shadow"/><path class="s000cieiu wm-shadow"/><path class="qxemtpr6f"/><path class="w6brq4-ss"/><path class="ywgot6btj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:refrigerator"} {...others} />);
}

export default Component;
