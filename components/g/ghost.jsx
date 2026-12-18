import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fy896exdq.css';
import '../../css/n/nr4u2nbld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fy896exdq"/><path class="nr4u2nbld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ghost"} {...others} />);
}

export default Component;
