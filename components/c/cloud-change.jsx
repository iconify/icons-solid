import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idtrd_--x.css';
import '../../css/g/ghas9qadp.css';
import '../../css/s/srmdw2vfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idtrd_--x"/><path class="ghas9qadp"/><path class="srmdw2vfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-change"} {...others} />);
}

export default Component;
