import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vzj1lf6py.css';
import '../../css/l/l-ako8f0i.css';
import '../../css/y/y-gjl_brr.css';
import '../../css/v/v8xoy44wr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vzj1lf6py wm-k"/><path class="l-ako8f0i wm-a"/><path class="wm-a y-gjl_brr"/><path class="v8xoy44wr wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chili"} {...others} />);
}

export default Component;
