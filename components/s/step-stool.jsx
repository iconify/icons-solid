import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwm-7ab1y.css';
import '../../css/s/st_g3bc2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nwm-7ab1y"/><path class="st_g3bc2e"/><line x1="5.7" x2="18.3" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:step-stool"} {...others} />);
}

export default Component;
