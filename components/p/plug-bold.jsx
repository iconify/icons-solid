import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lv6cdvbnp.css';
import '../../css/i/id36ogb9g.css';
import '../../css/i/i7r3nlbwg.css';
import '../../css/g/gz_am7bvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lv6cdvbnp"/><path class="id36ogb9g"/><path class="i7r3nlbwg"/><path class="gz_am7bvq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:plug-bold"} {...others} />);
}

export default Component;
