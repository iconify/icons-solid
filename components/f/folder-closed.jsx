import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z9fd8bcwg.css';
import '../../css/r/rjxanykkr.css';
import '../../css/b/bj2g1lbpz.css';
import '../../css/h/hp4wguy7l.css';
import '../../css/g/gd-4lp1pp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k z9fd8bcwg"/><path class="rjxanykkr wm-shine"/><path class="bj2g1lbpz wm-shine"/><path class="hp4wguy7l wm-shine"/><path class="gd-4lp1pp wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:folder-closed"} {...others} />);
}

export default Component;
