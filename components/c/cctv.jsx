import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h2avytj1r.css';
import '../../css/c/c9uxg1q4m.css';
import '../../css/i/i4ws1kbmp.css';
import '../../css/b/bf5vqw15d.css';
import '../../css/r/rreu4s35h.css';
import '../../css/t/tun_m7bis.css';
import '../../css/l/lh1ztwb2o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h2avytj1r wm-k"/><path class="c9uxg1q4m wm-k"/><path class="i4ws1kbmp wm-k"/><path class="bf5vqw15d wm-k"/><path class="rreu4s35h wm-k"/><path class="tun_m7bis wm-k"/><path class="lh1ztwb2o wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cctv"} {...others} />);
}

export default Component;
