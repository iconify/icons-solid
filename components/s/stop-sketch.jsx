import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c8hx79opt.css';
import '../../css/x/xzh1k16ew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c8hx79opt wm-k"/><path class="wm-k xzh1k16ew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:stop-sketch"} {...others} />);
}

export default Component;
