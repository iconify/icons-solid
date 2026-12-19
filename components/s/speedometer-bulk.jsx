import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k43y7ufbx.css';
import '../../css/g/guvhqpbuj.css';
import '../../css/z/zmlzw0nov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k43y7ufbx"/><path class="guvhqpbuj"/><path class="zmlzw0nov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speedometer-bulk"} {...others} />);
}

export default Component;
