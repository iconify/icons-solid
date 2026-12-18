import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tsmxw4b0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tsmxw4b0i"/><line x1="3" x2="21" y1="19" y2="19"/><line x1="12" x2="12" y1="5" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bell-curve"} {...others} />);
}

export default Component;
