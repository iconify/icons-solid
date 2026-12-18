import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt2khwbft.css';
import '../../css/q/q12b1wb9h.css';
import '../../css/l/l5twcvbqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mt2khwbft"/><circle class="q12b1wb9h"/><path class="l5twcvbqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:grasshopper"} {...others} />);
}

export default Component;
