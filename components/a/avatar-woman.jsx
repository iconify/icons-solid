import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ekidvabvj.css';
import '../../css/n/noaghsb2d.css';
import '../../css/e/ewq5e8b0h.css';
import '../../css/k/kr9qfqbem.css';
import '../../css/y/yj1d9l4cu.css';
import '../../css/i/izuga6dvk.css';
import '../../css/c/cggl8mbwh.css';
import '../../css/d/d1k4vcd7l.css';
import '../../css/w/wxzi46bgg.css';
import '../../css/z/z22xbkb-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ekidvabvj"/><path class="noaghsb2d"/><path class="ewq5e8b0h"/><path class="kr9qfqbem"/><path class="wm-shine yj1d9l4cu"/><path class="izuga6dvk wm-k"/><path class="cggl8mbwh wm-a"/><path class="d1k4vcd7l"/><path class="wxzi46bgg"/><path class="wm-shine z22xbkb-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-woman"} {...others} />);
}

export default Component;
