import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a6ml_w6ex.css';
import '../../css/w/waawfgbch.css';
import '../../css/t/twtcwdbwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a6ml_w6ex"/><path class="waawfgbch"/><path class="twtcwdbwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-success-broken"} {...others} />);
}

export default Component;
