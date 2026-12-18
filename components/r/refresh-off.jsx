import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xq0suobjb.css';
import '../../css/j/jrtsih4jq.css';
import '../../css/r/rkmvp3bny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xq0suobjb"/><path class="jrtsih4jq"/><path class="rkmvp3bny"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:refresh-off"} {...others} />);
}

export default Component;
