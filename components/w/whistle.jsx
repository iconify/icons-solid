import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/r/rm7pke4zf.css';
import '../../css/o/owxstrb7c.css';
import '../../css/h/h3pi4og1u.css';
import '../../css/b/bns83d2sj.css';
import '../../css/w/wh68hcb3w.css';
import '../../css/s/shilnfbvj.css';
import '../../css/l/lqs6-3j2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="rm7pke4zf wm-shadow"/><path class="owxstrb7c"/><path class="h3pi4og1u"/><path class="bns83d2sj"/><path class="wh68hcb3w wm-shine"/><path class="shilnfbvj wm-deco"/><path class="lqs6-3j2e wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:whistle"} {...others} />);
}

export default Component;
