import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ysiouolat.css';
import '../../css/n/nt01zwbjc.css';
import '../../css/o/o3lb5jtgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ysiouolat"/><path class="nt01zwbjc"/><path class="o3lb5jtgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:battery-low"} {...others} />);
}

export default Component;
