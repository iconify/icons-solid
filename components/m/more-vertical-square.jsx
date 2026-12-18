import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/w/w5vo61bxp.css';
import '../../css/m/mp8c9ub0r.css';
import '../../css/h/hkm_mrrzu.css';
import '../../css/p/p6q_u-fxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="w5vo61bxp"/><path class="mp8c9ub0r"/><path class="hkm_mrrzu"/><path class="p6q_u-fxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:more-vertical-square"} {...others} />);
}

export default Component;
