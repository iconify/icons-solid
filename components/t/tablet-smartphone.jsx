import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vrlgmyrwr.css';
import '../../css/q/q8_prsd4y.css';
import '../../css/t/t6vdtob4z.css';
import '../../css/m/mawp4qbon.css';
import '../../css/m/m5xvo0b6z.css';
import '../../css/t/tbao53bza.css';
import '../../css/k/khsbjpbqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="vrlgmyrwr wm-shadow"/><path class="q8_prsd4y"/><path class="t6vdtob4z"/><path class="mawp4qbon"/><path class="m5xvo0b6z"/><path class="tbao53bza wm-shine"/><path class="khsbjpbqw wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:tablet-smartphone"} {...others} />);
}

export default Component;
