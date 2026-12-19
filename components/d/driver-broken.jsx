import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/habpr3b5p.css';
import '../../css/y/yvv_-hb5b.css';
import '../../css/m/mdzjem-md.css';
import '../../css/h/hr982y0tz.css';
import '../../css/s/s52zzbcai.css';
import '../../css/k/kd0eghoel.css';
import '../../css/f/f3xck3b4v.css';
import '../../css/d/d72ndwu8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="habpr3b5p"/><path class="yvv_-hb5b"/><path class="mdzjem-md"/><path class="hr982y0tz"/><path class="s52zzbcai"/><path class="kd0eghoel"/><path class="f3xck3b4v"/><path class="d72ndwu8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-broken"} {...others} />);
}

export default Component;
