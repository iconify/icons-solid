import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mtobyyvwx.css';
import '../../css/x/xjk7mj0_v.css';
import '../../css/s/s-4bh2bgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mtobyyvwx"/><path class="xjk7mj0_v"/><path class="s-4bh2bgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-broken"} {...others} />);
}

export default Component;
