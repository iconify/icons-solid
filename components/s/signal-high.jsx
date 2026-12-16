import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/v0a6yemds.css';
import '../../css/v/vee7cbc1j.css';
import '../../css/s/s1ol7rbix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="v0a6yemds wm-shadow"/><path class="vee7cbc1j wm-shadow"/><path class="s1ol7rbix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:signal-high"} {...others} />);
}

export default Component;
