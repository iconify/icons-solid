import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dm6bfyuzq.css';
import '../../css/o/o81_zh5ru.css';
import '../../css/r/r7rc9kbxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dm6bfyuzq"/><path class="o81_zh5ru"/></g><path class="r7rc9kbxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:record-duotone"} {...others} />);
}

export default Component;
