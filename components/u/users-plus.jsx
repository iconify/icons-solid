import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/v/vc4y47bgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="vc4y47bgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:users-plus"} {...others} />);
}

export default Component;
