import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cqo824_fs.css';
import '../../css/m/mi5mk-bui.css';
import '../../css/k/kesechb0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="cqo824_fs"/><path class="mi5mk-bui wm-k"/><path class="kesechb0w wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:smartphone-lock-sketch"} {...others} />);
}

export default Component;
