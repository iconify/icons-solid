import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/e/ek-xpbe1w.css';
import '../../css/e/ezga9pbcc.css';
import '../../css/i/if7nvsbde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="ek-xpbe1w"/><path class="ezga9pbcc"/><path class="if7nvsbde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:spotify-twotone"} {...others} />);
}

export default Component;
