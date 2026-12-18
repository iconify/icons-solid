import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjagah6me.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fjagah6me"/><line x1="10" x2="14" y1="13.25" y2="13.25"/><line x1="8.5" x2="8.5" y1="16.5" y2="18"/><line x1="12" x2="12" y1="16.5" y2="18"/><line x1="15.5" x2="15.5" y1="16.5" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:laundry-basket"} {...others} />);
}

export default Component;
