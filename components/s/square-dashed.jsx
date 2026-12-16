import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/r/razyiub6w.css';
import '../../css/q/q7a-kdb2z.css';
import '../../css/r/rxq05jbnv.css';
import '../../css/b/be-e4fbdg.css';
import '../../css/f/fijh9bn-d.css';
import '../../css/j/j2may3baf.css';
import '../../css/d/dad5tjbqx.css';
import '../../css/b/b7qq-s2dk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="razyiub6w wm-shadow"/><path class="q7a-kdb2z"/><path class="rxq05jbnv"/><path class="be-e4fbdg"/><path class="fijh9bn-d"/><path class="j2may3baf"/><path class="dad5tjbqx wm-shine"/><path class="b7qq-s2dk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:square-dashed"} {...others} />);
}

export default Component;
