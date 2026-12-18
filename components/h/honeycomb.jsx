import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jq-3a3bee.css';
import '../../css/t/tmmd65vnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jq-3a3bee"/><path class="tmmd65vnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:honeycomb"} {...others} />);
}

export default Component;
