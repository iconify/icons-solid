import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s63ipxbgh.css';
import '../../css/y/yajfr6bdi.css';
import '../../css/r/r41o6_bmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="s63ipxbgh"/><path class="yajfr6bdi"/><path class="r41o6_bmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:accessibility"} {...others} />);
}

export default Component;
