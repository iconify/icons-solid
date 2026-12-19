import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_uknxb1k.css';
import '../../css/t/tjt73ktlv.css';
import '../../css/n/nc643hs9x.css';
import '../../css/y/yg85erb1e.css';
import '../../css/x/x40hogbtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v_uknxb1k"/><path class="tjt73ktlv"/><path class="nc643hs9x"/><path class="yg85erb1e"/><path class="x40hogbtw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-2-broken"} {...others} />);
}

export default Component;
