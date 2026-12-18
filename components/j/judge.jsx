import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/m/mh7ps9bwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="mh7ps9bwm"/><line x1="17.5" x2="20.75" y1="16" y2="19.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:judge"} {...others} />);
}

export default Component;
