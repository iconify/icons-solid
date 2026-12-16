import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qh4058hdh.css';
import '../../css/c/ch0s4jruy.css';
import '../../css/c/cf4n753qm.css';
import '../../css/f/ftr3fwbsb.css';
import '../../css/b/boeq_5bwj.css';
import '../../css/r/rkplkxb5q.css';
import '../../css/d/dp4bfek7t.css';
import '../../css/y/y_zjsfb6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qh4058hdh wm-shadow"/><path class="ch0s4jruy"/><path class="cf4n753qm wm-a"/><path class="ftr3fwbsb wm-a"/><path class="boeq_5bwj wm-a"/><path class="rkplkxb5q wm-shine"/><path class="dp4bfek7t"/><path class="wm-a y_zjsfb6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:peacock-feather"} {...others} />);
}

export default Component;
