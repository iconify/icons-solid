import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hxm9qcc_e.css';
import '../../css/u/ue7yk4bnv.css';
import '../../css/b/bxmt7nbci.css';
import '../../css/n/n8ezsrb8d.css';
import '../../css/w/wtj2r973z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hxm9qcc_e"/><path class="ue7yk4bnv wm-shine"/><path class="bxmt7nbci wm-k"/><path class="n8ezsrb8d wm-a"/><path class="wm-deco wtj2r973z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:factory"} {...others} />);
}

export default Component;
