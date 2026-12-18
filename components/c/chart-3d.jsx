import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k0jgha3aw.css';
import '../../css/m/mxec7-drv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k0jgha3aw"/><path class="mxec7-drv"/><line x1="18" x2="20.5" y1="5.5" y2="3"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-3d"} {...others} />);
}

export default Component;
