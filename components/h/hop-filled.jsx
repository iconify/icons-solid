import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y2okuc52o.css';
import '../../css/o/op0u22b4z.css';
import '../../css/g/gk1pxww9e.css';
import '../../css/i/inm0wcnnj.css';
import '../../css/k/kfjga8b2q.css';
import '../../css/k/kik0-4bbc.css';
import '../../css/s/scktd6jkj.css';
import '../../css/a/a-gs1fb8s.css';
import '../../css/e/e7_6wccwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y2okuc52o"/><path class="op0u22b4z"/><path class="gk1pxww9e"/><path class="inm0wcnnj"/><path class="kfjga8b2q"/><path class="kik0-4bbc"/><path class="scktd6jkj"/><path class="a-gs1fb8s"/><path class="e7_6wccwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hop-filled"} {...others} />);
}

export default Component;
