import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/krmq4qhxe.css';
import '../../css/b/bfvya0bpg.css';
import '../../css/a/ate350gsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="krmq4qhxe"/><path class="bfvya0bpg"/><path class="ate350gsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-tick-twotone"} {...others} />);
}

export default Component;
