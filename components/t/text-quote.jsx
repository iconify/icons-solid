import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/e/esvq7_beb.css';
import '../../css/k/kwlz0kbpu.css';
import '../../css/q/qpwtj7bda.css';
import '../../css/v/vwhkfli-t.css';
import '../../css/l/lf8xd1sua.css';
import '../../css/c/cplyi0b8x.css';
import '../../css/c/cclge1lip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="esvq7_beb wm-shadow"/><path class="kwlz0kbpu"/><path class="qpwtj7bda"/><path class="vwhkfli-t"/><path class="lf8xd1sua wm-shine"/><path class="cplyi0b8x wm-deco"/><path class="cclge1lip wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:text-quote"} {...others} />);
}

export default Component;
