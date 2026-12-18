import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a96v8otex.css';
import '../../css/l/lniajrbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a96v8otex"/><path class="lniajrbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wifi-alert"} {...others} />);
}

export default Component;
