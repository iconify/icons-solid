import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uz1s81knx.css';
import '../../css/k/kw9vwzbec.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/v/vftmbtb4a.css';
import '../../css/w/wm4ehp13b.css';
import '../../css/d/ddvbelbyh.css';
import '../../css/u/ufzaymbjp.css';
import '../../css/r/rakwt3bxz.css';
import '../../css/i/i349f8q0f.css';
import '../../css/p/p2673obio.css';
import '../../css/s/smzelwg7b.css';
import '../../css/n/nzv1gxbgj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uz1s81knx"/><path class="kw9vwzbec"/><path class="nyeqy1xus"/><path class="vftmbtb4a"/><path class="wm4ehp13b"/><path class="ddvbelbyh"/><path class="ufzaymbjp"/><path class="rakwt3bxz"/><path class="i349f8q0f"/><path class="p2673obio"/><path class="smzelwg7b"/><path class="nzv1gxbgj"/><path class="kw9vwzbec"/><path class="nyeqy1xus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-settings-duotone"} {...others} />);
}

export default Component;
