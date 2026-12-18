import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4xwcubqr.css';
import '../../css/n/niml8ybas.css';
import '../../css/n/nyl-f0buq.css';
import '../../css/q/q8aqnrehc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i4xwcubqr"/><path class="niml8ybas"/><path class="nyl-f0buq"/><circle class="q8aqnrehc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-lock"} {...others} />);
}

export default Component;
