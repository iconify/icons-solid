import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tdsdo0bzn.css';
import '../../css/p/p3-ghccff.css';
import '../../css/z/zll8bccxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tdsdo0bzn"/><path class="p3-ghccff"/><path class="zll8bccxy"/><path class="tdsdo0bzn"/><path class="p3-ghccff"/><path class="zll8bccxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-panel-top-duotone"} {...others} />);
}

export default Component;
