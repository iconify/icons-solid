import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x4m8k-b5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x4m8k-b5e"/><line x1="17.5" x2="17.5" y1="7.75" y2="11"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-off"} {...others} />);
}

export default Component;
