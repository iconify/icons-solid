import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q-_ckfbcu.css';
import '../../css/o/obei91bjj.css';
import '../../css/l/lt8z5mb5z.css';
import '../../css/x/x1ob79bfs.css';
import '../../css/g/g7pj-7bbe.css';
import '../../css/v/v11ewjbes.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q-_ckfbcu"/><path class="obei91bjj"/><path class="lt8z5mb5z"/><path class="x1ob79bfs"/><path class="g7pj-7bbe"/><path class="v11ewjbes"/><path class="q-_ckfbcu"/><path class="obei91bjj"/><path class="lt8z5mb5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bell-electric-duotone"} {...others} />);
}

export default Component;
