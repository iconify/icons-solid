import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iy4kf9bde.css';
import '../../css/y/y-bojvdhe.css';
import '../../css/x/xutyejeym.css';
import '../../css/y/ygw9s1x9x.css';
import '../../css/j/jxbnhnb6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iy4kf9bde"/><path class="wm-shine y-bojvdhe"/><path class="wm-k xutyejeym"/><path class="wm-a ygw9s1x9x"/><path class="jxbnhnb6d wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bot-off"} {...others} />);
}

export default Component;
