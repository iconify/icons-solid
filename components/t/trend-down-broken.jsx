import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/h/hoq1ztbby.css';
import '../../css/y/y0zi_f5uh.css';
import '../../css/t/tjgedthxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="hoq1ztbby"/><path class="y0zi_f5uh"/><path class="tjgedthxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trend-down-broken"} {...others} />);
}

export default Component;
