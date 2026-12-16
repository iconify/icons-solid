import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/w5enc2k1w.css';
import '../../css/c/c9lq22bgn.css';
import '../../css/z/z_-qkobqk.css';
import '../../css/h/hqzwe_b_o.css';
import '../../css/w/wiytmq0xb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="w5enc2k1w"/><path class="c9lq22bgn wm-shine"/><path class="wm-k z_-qkobqk"/><path class="hqzwe_b_o wm-a"/><path class="wiytmq0xb wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:container"} {...others} />);
}

export default Component;
