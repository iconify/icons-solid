import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oamvb72lc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bwmnwwblc.css';
import '../../css/l/lk3r0dbna.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oamvb72lc secondary"/><g class="dt0cm9dhy primary"><path class="bwmnwwblc"/><path class="lk3r0dbna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:reduce-motion-duo"} {...others} />);
}

export default Component;
