import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hagf1_bsa.css';
import '../../css/f/fhlc-pbvp.css';
import '../../css/s/soeookbjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hagf1_bsa"/><path class="fhlc-pbvp"/><path class="soeookbjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-circle-broken"} {...others} />);
}

export default Component;
