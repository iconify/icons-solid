import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w2y4_eb6x.css';
import '../../css/u/uj0utu2xa.css';
import '../../css/e/enw40ubwr.css';
import '../../css/j/ja74rbb2u.css';
import '../../css/y/yvptbymow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w2y4_eb6x"/><path class="uj0utu2xa"/></g><path class="enw40ubwr"/><path class="ja74rbb2u"/><path class="yvptbymow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-security-duotone"} {...others} />);
}

export default Component;
