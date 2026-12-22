import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tsvowhbrv.css';
import '../../css/k/kictbztqf.css';
import '../../css/e/eu3wgtvfo.css';
import '../../css/d/dcoggdc0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="tsvowhbrv"/><path class="kictbztqf"/><path class="eu3wgtvfo"/><path class="dcoggdc0f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bot-message-square"} {...others} />);
}

export default Component;
