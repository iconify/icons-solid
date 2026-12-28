import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gt2vxge_h.css';
import '../../css/l/lfy-8ry3b.css';
import '../../css/x/xh5d6ybmz.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="gt2vxge_h"/><path class="lfy-8ry3b"/><path class="xh5d6ybmz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cm-4x3"} {...others} />);
}

export default Component;
