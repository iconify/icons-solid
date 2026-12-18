import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/edjv6vb5r.css';
import '../../css/m/mmysfpbgj.css';
import '../../css/b/bskiqbbud.css';
import '../../css/v/vz3a3-bkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="edjv6vb5r"/><path class="mmysfpbgj"/><path class="bskiqbbud"/><path class="vz3a3-bkk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cash-out"} {...others} />);
}

export default Component;
