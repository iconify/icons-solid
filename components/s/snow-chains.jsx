import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqdo5go7o.css';
import '../../css/k/kbu01dcge.css';
import '../../css/t/thzeo9hum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qqdo5go7o"/><path class="kbu01dcge"/><path class="thzeo9hum"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snow-chains"} {...others} />);
}

export default Component;
