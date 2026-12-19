import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gg_vabcpo.css';
import '../../css/w/w92cwjbgu.css';
import '../../css/k/kg4ojwb-s.css';
import '../../css/q/qkwwjqbou.css';
import '../../css/y/yzj653_qs.css';
import '../../css/j/joi1x4b3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gg_vabcpo"/><path class="w92cwjbgu"/></g><path class="kg4ojwb-s"/><path class="qkwwjqbou"/><path class="yzj653_qs"/><path class="joi1x4b3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-sunny-duotone"} {...others} />);
}

export default Component;
