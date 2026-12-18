import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxcmysd5m.css';
import '../../css/v/vfj8f-bln.css';
import '../../css/j/jd6osklqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yxcmysd5m"/><line x1="12" x2="12" y1="6.5" y2="10.5"/><path class="vfj8f-bln"/><path class="jd6osklqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-temperature"} {...others} />);
}

export default Component;
