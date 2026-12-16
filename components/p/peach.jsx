import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vkj_tk_8z.css';
import '../../css/h/hb7hciwco.css';
import '../../css/j/jyrf7uwuj.css';
import '../../css/c/c3pi8bb5b.css';
import '../../css/j/jtbkxsy-p.css';
import '../../css/d/d-z0zzb6t.css';
import '../../css/c/cf49srovd.css';
import '../../css/a/ang8pkbsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="vkj_tk_8z wm-shadow"/><path class="hb7hciwco"/><path class="jyrf7uwuj"/><path class="c3pi8bb5b"/><path class="jtbkxsy-p"/><path class="d-z0zzb6t wm-shine"/><path class="cf49srovd wm-deco"/><path class="ang8pkbsr wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:peach"} {...others} />);
}

export default Component;
