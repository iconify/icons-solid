import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nfkylk0kd.css';
import '../../css/m/mt4u4mbtd.css';
import '../../css/m/m33x-ownv.css';
import '../../css/q/qsq7jnbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nfkylk0kd"/><path class="mt4u4mbtd"/><path class="m33x-ownv"/><path class="qsq7jnbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-high-broken"} {...others} />);
}

export default Component;
