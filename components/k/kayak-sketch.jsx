import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bw9jujbgh.css';
import '../../css/x/xn8qlgbfs.css';
import '../../css/q/qz7ix6b1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bw9jujbgh wm-k"/><path class="wm-k xn8qlgbfs"/><path class="qz7ix6b1n wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kayak-sketch"} {...others} />);
}

export default Component;
