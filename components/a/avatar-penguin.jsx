import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/f7x-iu2_t.css';
import '../../css/g/ga3oisb6q.css';
import '../../css/q/q_v2bnblm.css';
import '../../css/h/hdjqast7d.css';
import '../../css/i/i6sho7xzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="f7x-iu2_t wm-shadow"/><path class="ga3oisb6q wm-shadow"/><path class="q_v2bnblm"/><path class="hdjqast7d"/><path class="i6sho7xzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-penguin"} {...others} />);
}

export default Component;
