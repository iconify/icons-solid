import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/asfe465qx.css';
import '../../css/n/n5t2ydmbp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="asfe465qx"/><rect class="n5t2ydmbp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:monument"} {...others} />);
}

export default Component;
