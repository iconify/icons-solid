import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/dt1m-rtcn.css';
import '../../css/c/c6a944bqx.css';
import '../../css/c/c6tq-9bsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="dt1m-rtcn"/><path class="c6a944bqx"/><path class="c6tq-9bsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:move-diagonal"} {...others} />);
}

export default Component;
