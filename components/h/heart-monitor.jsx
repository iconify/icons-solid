import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxtcyzb3k.css';
import '../../css/r/rkq51644r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxtcyzb3k"/><path class="rkq51644r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heart-monitor"} {...others} />);
}

export default Component;
