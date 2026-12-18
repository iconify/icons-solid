import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n9j1s6x2o.css';
import '../../css/w/wx5z-acma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n9j1s6x2o"/><line x1="7.74" x2="16.26" y1="11" y2="11"/><path class="wx5z-acma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shuttlecock"} {...others} />);
}

export default Component;
