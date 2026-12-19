import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gugq_vbkd.css';
import '../../css/w/wvf7wcb6h.css';
import '../../css/a/a-v36ng-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gugq_vbkd"/><path class="wvf7wcb6h"/><path class="a-v36ng-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical"} {...others} />);
}

export default Component;
