import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/og--f10zv.css';
import '../../css/p/poijpac9f.css';
import '../../css/n/n6lnu-b-s.css';
import '../../css/j/j1_v2vc_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="og--f10zv"/><path class="poijpac9f"/><path class="n6lnu-b-s"/><path class="j1_v2vc_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ev-charger"} {...others} />);
}

export default Component;
