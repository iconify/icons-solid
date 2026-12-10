import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xq_fx23tf.css';
import '../../css/b/bkasd4b7e.css';
import '../../css/b/bbyxc5b7d.css';
import '../../css/d/dtnuu-duu.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="xq_fx23tf"/><path class="bkasd4b7e"/><path class="bbyxc5b7d"/><path class="dtnuu-duu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:vc-4x3"} {...others} />);
}

export default Component;
