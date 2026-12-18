import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/igp43bcdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="igp43bcdq"/><line x1="10" x2="10" y1="5.75" y2="17.25"/><line x1="15.25" x2="18.5" y1="5.25" y2="5.25"/><line x1="15.25" x2="17.25" y1="8.75" y2="8.75"/><line x1="15.25" x2="18.5" y1="12.25" y2="12.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thermometer-full"} {...others} />);
}

export default Component;
