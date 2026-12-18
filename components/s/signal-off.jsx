import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz4uoqb_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5.25" x2="5.25" y1="19.5" y2="15.5"/><path class="vz4uoqb_j"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:signal-off"} {...others} />);
}

export default Component;
