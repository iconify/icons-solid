import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/y/yka7f-bpq.css';
import '../../css/s/s41pkvbfl.css';
import '../../css/z/zp9y3vbnj.css';
import '../../css/s/s4hwh4-ej.css';
import '../../css/x/xpnjanbvu.css';
import '../../css/s/shilnfbvj.css';
import '../../css/i/iqhjyybzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow yka7f-bpq"/><path class="s41pkvbfl"/><path class="zp9y3vbnj"/><path class="s4hwh4-ej"/><path class="wm-shine xpnjanbvu"/><path class="shilnfbvj wm-deco"/><path class="iqhjyybzt wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:hand-grab"} {...others} />);
}

export default Component;
