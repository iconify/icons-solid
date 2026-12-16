import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r-i1vk2em.css';
import '../../css/m/m7zopqb6t.css';
import '../../css/e/eft2g9bmd.css';
import '../../css/i/i73txabqs.css';
import '../../css/z/zf9cl_02o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r-i1vk2em wm-deco"/><path class="m7zopqb6t wm-k"/><path class="eft2g9bmd wm-k"/><path class="i73txabqs wm-k"/><path class="wm-k zf9cl_02o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:signal-zero"} {...others} />);
}

export default Component;
