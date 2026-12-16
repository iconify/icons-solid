import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wlhhizb-a.css';
import '../../css/j/jbb3wybwz.css';
import '../../css/j/jk6h9nbzq.css';
import '../../css/g/g3lpftcay.css';
import '../../css/o/omsch_jui.css';
import '../../css/u/us006yukd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wlhhizb-a wm-shadow"/><path class="jbb3wybwz"/><path class="jk6h9nbzq"/><path class="g3lpftcay"/><path class="omsch_jui wm-shine"/><path class="us006yukd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:message-square-heart"} {...others} />);
}

export default Component;
