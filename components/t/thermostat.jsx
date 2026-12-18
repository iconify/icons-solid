import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4n6qd29o.css';
import '../../css/b/b9x_nebfe.css';
import '../../css/c/cvk--017m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="q4n6qd29o"/><path class="b9x_nebfe"/><circle class="cvk--017m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thermostat"} {...others} />);
}

export default Component;
