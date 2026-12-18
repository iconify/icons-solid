import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6tglk2jt.css';
import '../../css/x/xvbjhr8df.css';
import '../../css/q/qy6ff7tby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l6tglk2jt"/><path class="xvbjhr8df"/><path class="qy6ff7tby"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:slider-vertical"} {...others} />);
}

export default Component;
