import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/huchwmb7m.css';
import '../../css/e/emqtzwb0r.css';
import '../../css/h/hrj-_jxvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="huchwmb7m"/><path class="emqtzwb0r"/><path class="hrj-_jxvv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2"} {...others} />);
}

export default Component;
