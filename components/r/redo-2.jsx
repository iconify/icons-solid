import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/q/q3h6facoc.css';
import '../../css/t/tpiygnb5o.css';
import '../../css/s/sf6xuyb3b.css';
import '../../css/a/acofc3rsy.css';
import '../../css/b/bm1pmvbrf.css';
import '../../css/z/zyw_44vkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="q3h6facoc wm-shadow"/><path class="tpiygnb5o"/><path class="sf6xuyb3b"/><path class="acofc3rsy"/><path class="bm1pmvbrf wm-shine"/><path class="wm-deco zyw_44vkt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:redo-2"} {...others} />);
}

export default Component;
