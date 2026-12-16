import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rlpre4bor.css';
import '../../css/a/a1ej8g1vt.css';
import '../../css/p/p-edh7bek.css';
import '../../css/x/xl7bmcw8z.css';
import '../../css/u/uujkjabxm.css';
import '../../css/q/q_st7vb7h.css';
import '../../css/h/h6nufebrg.css';
import '../../css/t/to3ydrbna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rlpre4bor"/><path class="a1ej8g1vt"/><path class="p-edh7bek"/><path class="wm-shine xl7bmcw8z"/><path class="uujkjabxm wm-k"/><path class="q_st7vb7h wm-k"/><path class="h6nufebrg wm-a"/><path class="to3ydrbna wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:surfboard"} {...others} />);
}

export default Component;
