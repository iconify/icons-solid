import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wnxlphb_i.css';
import '../../css/g/g-dwgfajg.css';
import '../../css/s/s_u803b6t.css';
import '../../css/p/p8h_t6b5g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wnxlphb_i"/><path class="g-dwgfajg wm-shine"/><path class="s_u803b6t wm-k"/><path class="p8h_t6b5g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:circuit-board"} {...others} />);
}

export default Component;
