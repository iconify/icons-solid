import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vy25bznog.css';
import '../../css/l/l888ssy_d.css';
import '../../css/y/ydj9ilbxo.css';
import '../../css/f/f9yhj6bhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vy25bznog"/><circle class="l888ssy_d wm-s"/><circle class="wm-s ydj9ilbxo"/><circle class="f9yhj6bhg wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mistletoe"} {...others} />);
}

export default Component;
