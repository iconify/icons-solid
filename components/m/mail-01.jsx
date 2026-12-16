import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dt-emlbjp.css';
import '../../css/e/e5kqksb_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dt-emlbjp"/><path class="e5kqksb_y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-01"} {...others} />);
}

export default Component;
