import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rswht_h5r.css';
import '../../css/d/dznc_wluh.css';
import '../../css/j/jvzejtoax.css';
import '../../css/z/zlynojbwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rswht_h5r"/><path class="dznc_wluh"/><path class="jvzejtoax"/><path class="zlynojbwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:electricity-broken"} {...others} />);
}

export default Component;
