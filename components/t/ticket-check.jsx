import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r2jlpyckw.css';
import '../../css/v/vr8974bnj.css';
import '../../css/s/s9gnqbcps.css';
import '../../css/q/qt6jhcxgi.css';
import '../../css/z/zyu1fdblt.css';
import '../../css/o/om4tifbcw.css';
import '../../css/p/p0lsedb6b.css';
import '../../css/g/gp6mlcycl.css';
import '../../css/y/ycu_kbb0u.css';
import '../../css/f/fx28u-jbt.css';
import '../../css/b/bw7e_qbwn.css';
import '../../css/c/cx7pqcbfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="r2jlpyckw wm-shadow"/><path class="vr8974bnj wm-shadow"/><path class="s9gnqbcps wm-k"/><path class="qt6jhcxgi wm-k"/><path class="wm-k zyu1fdblt"/><path class="om4tifbcw wm-k"/><path class="p0lsedb6b wm-s"/><path class="gp6mlcycl wm-s"/><path class="wm-s ycu_kbb0u"/><path class="fx28u-jbt wm-s"/><path class="bw7e_qbwn wm-s"/><path class="cx7pqcbfp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:ticket-check"} {...others} />);
}

export default Component;
