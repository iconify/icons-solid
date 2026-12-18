import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnmxracry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tnmxracry"/><line x1="8" x2="16" y1="8" y2="8"/><line x1="12" x2="12" y1="8" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-fit"} {...others} />);
}

export default Component;
