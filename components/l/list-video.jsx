import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/n/njp-bibgz.css';
import '../../css/h/hujghkbmy.css';
import '../../css/h/h_k0w_b1h.css';
import '../../css/s/sc8ccn2fs.css';
import '../../css/j/jf3cnqn6g.css';
import '../../css/n/nocgr1bcp.css';
import '../../css/h/ht_sv_b_h.css';
import '../../css/q/q_ztyeb0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="njp-bibgz wm-shadow"/><path class="hujghkbmy"/><path class="h_k0w_b1h"/><path class="sc8ccn2fs"/><path class="jf3cnqn6g"/><path class="nocgr1bcp"/><path class="ht_sv_b_h wm-shine"/><path class="q_ztyeb0r wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:list-video"} {...others} />);
}

export default Component;
