import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nnvtegbou.css';
import '../../css/j/jz72b0bjg.css';
import '../../css/w/w696b0z5c.css';
import '../../css/f/f-e7xcgmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nnvtegbou"/><path class="jz72b0bjg"/><path class="w696b0z5c"/><path class="f-e7xcgmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-up-broken"} {...others} />);
}

export default Component;
