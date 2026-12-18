import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/chym7pn-p.css';
import '../../css/c/cubv_ibhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="chym7pn-p"/><line x1="3" x2="9.5" y1="17" y2="17"/><path class="cubv_ibhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wind-alert"} {...others} />);
}

export default Component;
