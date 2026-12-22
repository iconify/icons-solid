import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n2kv54jih.css';
import '../../css/x/xv5h99wpc.css';
import '../../css/e/e_r8niwlx.css';
import '../../css/x/xzq-voxam.css';
import '../../css/c/c27t8ac_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="n2kv54jih"/><path class="xv5h99wpc"/><path class="e_r8niwlx"/><path class="xzq-voxam"/><path class="c27t8ac_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:drumstick"} {...others} />);
}

export default Component;
