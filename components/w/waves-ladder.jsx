import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a4mvd_x-x.css';
import '../../css/o/o9o482bgl.css';
import '../../css/c/cfd43lbgp.css';
import '../../css/r/r182r524c.css';
import '../../css/y/ydrs0ob2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a4mvd_x-x"/><path class="o9o482bgl"/><path class="cfd43lbgp"/><path class="r182r524c"/><path class="ydrs0ob2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-ladder"} {...others} />);
}

export default Component;
