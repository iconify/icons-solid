import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qjzi9djmh.css';
import '../../css/d/dy9v0fbfi.css';
import '../../css/k/k-qlzc36n.css';
import '../../css/n/nge1-5b4g.css';
import '../../css/n/nf60qts_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><ellipse class="qjzi9djmh wm-k"/><ellipse class="dy9v0fbfi wm-k"/><circle class="k-qlzc36n wm-k"/><path class="nge1-5b4g wm-k"/><path class="nf60qts_j wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ant"} {...others} />);
}

export default Component;
