import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wlhlrvnup.css';
import '../../css/l/l_9c-zvos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wlhlrvnup"/><path class="l_9c-zvos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:frame-rate"} {...others} />);
}

export default Component;
