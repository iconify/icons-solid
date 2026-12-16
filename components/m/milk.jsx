import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u_rs-acqu.css';
import '../../css/k/khj2usbjr.css';
import '../../css/h/hezz_pb_v.css';
import '../../css/r/r5jckzb0s.css';
import '../../css/s/shej8zj-i.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="u_rs-acqu"/><path class="khj2usbjr"/><path class="hezz_pb_v wm-shine"/><path class="r5jckzb0s wm-k"/><path class="shej8zj-i wm-a"/><path class="wm-deco wo89xnbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:milk"} {...others} />);
}

export default Component;
