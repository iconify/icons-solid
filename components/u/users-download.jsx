import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/q/qp0-35bwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="qp0-35bwy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:users-download"} {...others} />);
}

export default Component;
