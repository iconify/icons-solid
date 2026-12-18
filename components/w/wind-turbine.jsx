import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cavjo7bxv.css';
import '../../css/e/e46vlkavz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="cavjo7bxv"/><path class="e46vlkavz"/><line x1="7.5" x2="16.5" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wind-turbine"} {...others} />);
}

export default Component;
