import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/h/h3cp7l2_e.css';
import '../../css/u/ujif_8bpi.css';
import '../../css/u/ur9xrq6tn.css';
import '../../css/b/b6wecy-ij.css';
import '../../css/e/elxa067pa.css';
import '../../css/o/o-ow7_xem.css';
import '../../css/w/wh5ybjb1q.css';
import '../../css/e/eozjdcwto.css';
import '../../css/q/qgvoivhgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="h3cp7l2_e wm-shadow"/><path class="ujif_8bpi"/><path class="ur9xrq6tn"/><path class="b6wecy-ij"/><path class="elxa067pa wm-shine"/><path class="o-ow7_xem wm-s"/><path class="wh5ybjb1q wm-s"/><path class="eozjdcwto wm-s"/><path class="qgvoivhgd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:phone-plus"} {...others} />);
}

export default Component;
