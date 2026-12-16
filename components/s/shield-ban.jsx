import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d4w8jxfuk.css';
import '../../css/p/pcrd0f4kk.css';
import '../../css/p/pmfb0562b.css';
import '../../css/n/nwybfbcrh.css';
import '../../css/y/yme357bnb.css';
import '../../css/z/zgeqs6b4j.css';
import '../../css/w/wrrvl7ncu.css';
import '../../css/j/j1hn5vbdn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d4w8jxfuk"/><path class="pcrd0f4kk"/><path class="pmfb0562b"/><path class="nwybfbcrh wm-shine"/><path class="wm-k yme357bnb"/><path class="wm-a zgeqs6b4j"/><path class="wrrvl7ncu"/><path class="j1hn5vbdn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shield-ban"} {...others} />);
}

export default Component;
