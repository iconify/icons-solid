import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/n/n4b2l_bjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dlkt7j5jj"/><path class="n4b2l_bjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:compass-outline"} {...others} />);
}

export default Component;
