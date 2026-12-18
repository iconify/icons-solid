import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ge7h021ai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ge7h021ai"/><line x1="3" x2="9.5" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-wind"} {...others} />);
}

export default Component;
