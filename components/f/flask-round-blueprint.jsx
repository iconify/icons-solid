import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/k0nr1ebbk.css';
import '../../css/i/im80_cb9b.css';
import '../../css/n/nip8kwy2i.css';
import '../../css/z/zya4xeb0k.css';
import '../../css/f/f6qq51jnz.css';
import '../../css/o/omq45bb8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="k0nr1ebbk wm-deco"/><path class="im80_cb9b wm-deco"/><path class="nip8kwy2i wm-deco"/><path class="wm-k zya4xeb0k"/><path class="f6qq51jnz wm-a"/><path class="omq45bb8k wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flask-round-blueprint"} {...others} />);
}

export default Component;
