import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qykd_ra2j.css';
import '../../css/b/bj-d_hb-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qykd_ra2j"/><path class="bj-d_hb-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-3-broken"} {...others} />);
}

export default Component;
