import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hudpxfbrf.css';
import '../../css/g/g-wxfoi6j.css';
import '../../css/v/vr759ybkj.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hudpxfbrf"/><path class="g-wxfoi6j"/><path class="vr759ybkj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:vc-1x1"} {...others} />);
}

export default Component;
