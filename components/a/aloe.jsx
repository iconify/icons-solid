import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q5fwdekbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q5fwdekbz"/><line x1="5" x2="19" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:aloe"} {...others} />);
}

export default Component;
