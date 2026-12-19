import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-w8v-bfx.css';
import '../../css/q/qjoidvjix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j-w8v-bfx"/><path class="qjoidvjix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-2-twotone"} {...others} />);
}

export default Component;
