import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ku_aqszdw.css';
import '../../css/b/bvps0s7-m.css';
import '../../css/m/mrni85hjf.css';
import '../../css/x/xswcq8bjv.css';
import '../../css/u/uvhzuacyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ku_aqszdw"/><path class="bvps0s7-m"/><path class="mrni85hjf"/><path class="xswcq8bjv"/><path class="uvhzuacyn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:list-numbered"} {...others} />);
}

export default Component;
