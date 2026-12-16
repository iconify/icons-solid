import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fqn7nccks.css';
import '../../css/b/b6o_x9b8u.css';
import '../../css/p/p_cfm-4jr.css';
import '../../css/g/g3zm9u0dv.css';
import '../../css/g/g4j8wob6p.css';
import '../../css/t/tjruv_bvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="fqn7nccks wm-shadow"/><path class="b6o_x9b8u"/><path class="p_cfm-4jr"/><path class="g3zm9u0dv"/><path class="g4j8wob6p wm-shine"/><path class="tjruv_bvz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:walkie-talkie"} {...others} />);
}

export default Component;
