import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hou73ituj.css';
import '../../css/t/tfi9y2i-a.css';
import '../../css/m/ma7n6hbjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hou73ituj"/><path class="tfi9y2i-a"/><path class="ma7n6hbjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ice-cubes"} {...others} />);
}

export default Component;
