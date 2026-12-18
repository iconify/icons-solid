import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j96_6vbqv.css';
import '../../css/j/jhgk0ib4y.css';
import '../../css/j/jijhcl4bm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j96_6vbqv"/><circle class="jhgk0ib4y"/><path class="jijhcl4bm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:geofence"} {...others} />);
}

export default Component;
