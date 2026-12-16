import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o3iykjc_u.css';
import '../../css/m/mgaqdfb0c.css';
import '../../css/u/uxfkzyb4u.css';
import '../../css/y/y-8fse6kr.css';
import '../../css/j/jefnl2zyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o3iykjc_u wm-k"/><path class="mgaqdfb0c"/><path class="uxfkzyb4u wm-k"/><circle class="y-8fse6kr"/><path class="jefnl2zyl wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:turtle"} {...others} />);
}

export default Component;
