import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o_jj_nb7h.css';
import '../../css/o/obpcdsbwu.css';
import '../../css/w/wq3omobhe.css';
import '../../css/f/f6ws07l8s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o_jj_nb7h"/><path class="obpcdsbwu"/></g><path class="wq3omobhe"/><path class="f6ws07l8s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:row-vertical-duotone"} {...others} />);
}

export default Component;
