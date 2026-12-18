import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gnz91gbqh.css';
import '../../css/s/sgoiqcq6f.css';
import '../../css/w/wf8-013by.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gnz91gbqh"/><path class="sgoiqcq6f"/><path class="wf8-013by"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:slider-horizontal"} {...others} />);
}

export default Component;
