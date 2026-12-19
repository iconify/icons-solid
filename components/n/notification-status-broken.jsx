import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfz758big.css';
import '../../css/x/xf-4ak9cn.css';
import '../../css/v/vyfji4bej.css';
import '../../css/d/dw_hnerfh.css';
import '../../css/d/d46hxbn5o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sfz758big"/><path class="xf-4ak9cn"/><path class="vyfji4bej"/><path class="dw_hnerfh"/><path class="d46hxbn5o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-status-broken"} {...others} />);
}

export default Component;
