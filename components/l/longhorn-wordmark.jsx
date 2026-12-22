import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i6elqxbeo.css';
import '../../css/d/dgvvzxb_e.css';
import '../../css/g/g8-sq555y.css';
import '../../css/d/dnlxh_tts.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="i6elqxbeo"/><path class="dgvvzxb_e"/><path class="g8-sq555y"/><path class="dnlxh_tts"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:longhorn-wordmark"} {...others} />);
}

export default Component;
