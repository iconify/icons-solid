import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qfdztwb0c.css';
import '../../css/n/n-v6dob5i.css';
import '../../css/c/cdb4w90-y.css';
import '../../css/s/shzkooeed.css';
import '../../css/y/yqvbezeso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qfdztwb0c"/><path class="n-v6dob5i"/><path class="cdb4w90-y"/><path class="shzkooeed"/><path class="yqvbezeso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-vertically"} {...others} />);
}

export default Component;
