import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/puxqgacyo.css';
import '../../css/n/nt6lb4a0w.css';
import '../../css/v/vuq4s9bmc.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="puxqgacyo"/><path class="nt6lb4a0w"/><path class="vuq4s9bmc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:am-4x3"} {...others} />);
}

export default Component;
