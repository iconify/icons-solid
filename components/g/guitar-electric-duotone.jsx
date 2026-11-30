import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b8q0hxbzt.css';
import '../../css/z/zxklj6bww.css';
import '../../css/e/ef8hlib2d.css';
import '../../css/e/e2l4p1bil.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b8q0hxbzt"/><path class="zxklj6bww"/><path class="ef8hlib2d"/><path class="b8q0hxbzt"/><path class="e2l4p1bil"/><path class="zxklj6bww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:guitar-electric-duotone"} {...others} />);
}

export default Component;
