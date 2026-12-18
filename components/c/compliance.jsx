import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ti-ec-btl.css';
import '../../css/r/r03dqncav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ti-ec-btl"/><path class="r03dqncav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:compliance"} {...others} />);
}

export default Component;
