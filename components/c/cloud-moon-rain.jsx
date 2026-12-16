import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aa32ojndj.css';
import '../../css/a/ahr4shbiy.css';
import '../../css/v/valjopeza.css';
import '../../css/n/nbxcc1b3y.css';
import '../../css/t/tdpfq3p7n.css';
import '../../css/p/pm7ea1b_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="aa32ojndj wm-shadow"/><path class="ahr4shbiy wm-shadow"/><path class="valjopeza"/><path class="nbxcc1b3y"/><path class="tdpfq3p7n"/><path class="pm7ea1b_q wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cloud-moon-rain"} {...others} />);
}

export default Component;
