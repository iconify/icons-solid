import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/chm41kb4l.css';
import '../../css/k/ke34e_b_t.css';
import '../../css/b/bnokdnb1z.css';
import '../../css/i/ifyfrabkv.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="chm41kb4l"/><path class="ke34e_b_t wm-shine"/><path class="bnokdnb1z wm-k"/><path class="ifyfrabkv wm-a"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:vr-headset"} {...others} />);
}

export default Component;
