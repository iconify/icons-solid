import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rs-d_y_0o.css';
import '../../css/i/idy63mbna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rs-d_y_0o"/><path class="idy63mbna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:antenna"} {...others} />);
}

export default Component;
