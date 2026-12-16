import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tnmruxlaw.css';
import '../../css/b/b_7fodb2w.css';
import '../../css/q/q1etglbxu.css';
import '../../css/j/jtxpr2b0d.css';
import '../../css/w/wz-rhvivc.css';
import '../../css/l/lou857bws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="tnmruxlaw wm-shadow"/><path class="b_7fodb2w"/><path class="q1etglbxu"/><path class="jtxpr2b0d"/><path class="wm-shine wz-rhvivc"/><path class="lou857bws wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:list-collapse"} {...others} />);
}

export default Component;
