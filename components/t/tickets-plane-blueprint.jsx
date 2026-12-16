import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tukcchbki.css';
import '../../css/d/dzbw2v_2n.css';
import '../../css/n/nk_-rfb2s.css';
import '../../css/m/mic9d0b1u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="tukcchbki wm-deco"/><path class="dzbw2v_2n wm-deco"/><path class="nk_-rfb2s wm-k"/><path class="mic9d0b1u wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tickets-plane-blueprint"} {...others} />);
}

export default Component;
