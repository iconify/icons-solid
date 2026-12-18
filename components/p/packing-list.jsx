import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhjydmbjk.css';
import '../../css/t/tzkr5tmgz.css';
import '../../css/g/gtx1rbc4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zhjydmbjk"/><path class="tzkr5tmgz"/><line x1="13" x2="17.5" y1="11.75" y2="11.75"/><path class="gtx1rbc4g"/><line x1="13" x2="17.5" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:packing-list"} {...others} />);
}

export default Component;
