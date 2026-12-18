import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hodyelmpx.css';
import '../../css/f/fwxaodbab.css';
import '../../css/w/w4p1xlb-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hodyelmpx"/><path class="fwxaodbab"/><path class="w4p1xlb-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:upload"} {...others} />);
}

export default Component;
