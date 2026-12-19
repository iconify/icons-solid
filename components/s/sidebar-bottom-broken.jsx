import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1h4gac-o.css';
import '../../css/d/d_ycp4b-s.css';
import '../../css/d/d05lbdbqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k1h4gac-o"/><path class="d_ycp4b-s"/><path class="k1h4gac-o"/><path class="d05lbdbqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-bottom-broken"} {...others} />);
}

export default Component;
