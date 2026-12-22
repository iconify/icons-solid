import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f-bacib5d.css';
import '../../css/m/m4zsntcrs.css';
import '../../css/x/xq8_or75z.css';
import '../../css/z/zkp-w45kk.css';
import '../../css/b/bn9ilsbim.css';
import '../../css/n/n-wbnth_q.css';
import '../../css/v/vtro4ue1j.css';
import '../../css/d/d8-p77b3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="f-bacib5d"/><path class="m4zsntcrs"/><path class="xq8_or75z"/><path class="zkp-w45kk"/><path class="bn9ilsbim"/><path class="n-wbnth_q"/><path class="vtro4ue1j"/><path class="d8-p77b3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:phone-incoming"} {...others} />);
}

export default Component;
