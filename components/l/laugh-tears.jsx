import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mhvj7ib2w.css';
import '../../css/q/qhmhz1h5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mhvj7ib2w"/><path class="qhmhz1h5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:laugh-tears"} {...others} />);
}

export default Component;
