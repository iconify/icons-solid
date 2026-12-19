import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/usz0urbdr.css';
import '../../css/s/se160sn8n.css';
import '../../css/s/sm-76hbtl.css';
import '../../css/t/tgf0rdbox.css';
import '../../css/l/l3l2d1p_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="usz0urbdr"/><path class="se160sn8n"/><path class="sm-76hbtl"/><path class="tgf0rdbox"/><path class="l3l2d1p_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sun-fog-bold"} {...others} />);
}

export default Component;
