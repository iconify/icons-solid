import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nsr763bym.css';
import '../../css/m/m6e684bgg.css';
import '../../css/p/pwj-8hbdi.css';
import '../../css/j/j4kcf9h-d.css';
import '../../css/g/gfjky4bgz.css';
import '../../css/b/b1m4-huek.css';
import '../../css/v/vmuu9xbfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nsr763bym wm-k"/><path class="m6e684bgg wm-deco"/><path class="pwj-8hbdi wm-k"/><path class="j4kcf9h-d wm-k"/><path class="gfjky4bgz wm-shadow"/><path class="b1m4-huek wm-shine"/><path class="vmuu9xbfp wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:smartphone-lock"} {...others} />);
}

export default Component;
