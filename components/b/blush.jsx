import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/q/q_4p8nbav.css';
import '../../css/t/tbdoahunr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="q_4p8nbav"/><line x1="5.5" x2="7" y1="13.25" y2="13.25"/><line x1="17" x2="18.5" y1="13.25" y2="13.25"/><path class="tbdoahunr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blush"} {...others} />);
}

export default Component;
