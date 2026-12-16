import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/y/yda3tjb5c.css';
import '../../css/g/gi86x93fk.css';
import '../../css/u/up_eoob7f.css';
import '../../css/k/kgkc1rl7t.css';
import '../../css/d/dsyb5lbsz.css';
import '../../css/s/shilnfbvj.css';
import '../../css/l/lqs6-3j2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow yda3tjb5c"/><path class="gi86x93fk"/><path class="up_eoob7f"/><path class="kgkc1rl7t"/><path class="dsyb5lbsz wm-shine"/><path class="shilnfbvj wm-deco"/><path class="lqs6-3j2e wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:undo-2"} {...others} />);
}

export default Component;
