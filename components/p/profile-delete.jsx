import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lm76fpb1n.css';
import '../../css/u/uskb92bsy.css';
import '../../css/g/g_t1v2brr.css';
import '../../css/w/whainbbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lm76fpb1n"/><path class="uskb92bsy"/><path class="g_t1v2brr"/><path class="whainbbuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-delete"} {...others} />);
}

export default Component;
