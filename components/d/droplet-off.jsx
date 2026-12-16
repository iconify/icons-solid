import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/t4fmb_tlx.css';
import '../../css/h/hha7k0mfc.css';
import '../../css/d/d7y_lbwcp.css';
import '../../css/s/szaaq3rve.css';
import '../../css/e/eh-t8hb3f.css';
import '../../css/v/vn9n4obyk.css';
import '../../css/m/mamj31z5h.css';
import '../../css/r/rl1rttwal.css';
import '../../css/t/tv5yr4beu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="t4fmb_tlx wm-shadow"/><path class="hha7k0mfc"/><path class="d7y_lbwcp"/><path class="szaaq3rve"/><path class="eh-t8hb3f wm-shine"/><path class="vn9n4obyk wm-s"/><path class="mamj31z5h wm-s"/><path class="rl1rttwal wm-s"/><path class="tv5yr4beu wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:droplet-off"} {...others} />);
}

export default Component;
