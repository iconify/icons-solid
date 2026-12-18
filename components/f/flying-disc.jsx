import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/ql_20ebsy.css';
import '../../css/k/kqvrzdyts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ql_20ebsy"/><path class="kqvrzdyts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flying-disc"} {...others} />);
}

export default Component;
