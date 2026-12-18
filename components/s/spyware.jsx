import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rhsnjabos.css';
import '../../css/h/h_tsn8bxt.css';
import '../../css/o/oe2ro4b6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rhsnjabos"/><circle class="h_tsn8bxt"/><path class="oe2ro4b6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spyware"} {...others} />);
}

export default Component;
