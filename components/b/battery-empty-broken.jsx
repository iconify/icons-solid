import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6n7cp__x.css';
import '../../css/l/l8p1_hb-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v6n7cp__x"/><path class="l8p1_hb-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-empty-broken"} {...others} />);
}

export default Component;
