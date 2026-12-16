import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l46--2agk.css';
import '../../css/c/cpkugg5ma.css';
import '../../css/u/u_h285zul.css';
import '../../css/a/a88d9n10m.css';
import '../../css/z/zm_qhjb2v.css';
import '../../css/p/p1pntkvnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l46--2agk"/><path class="cpkugg5ma"/><path class="u_h285zul wm-shine"/><path class="a88d9n10m wm-k"/><path class="wm-a zm_qhjb2v"/><path class="p1pntkvnd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:passport"} {...others} />);
}

export default Component;
