import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kuatsebdd.css';
import '../../css/q/qd39h_brs.css';
import '../../css/w/wibkl7bvb.css';
import '../../css/q/qwuwo3dkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kuatsebdd"/><path class="qd39h_brs"/><path class="wibkl7bvb"/><path class="qwuwo3dkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-search-broken"} {...others} />);
}

export default Component;
