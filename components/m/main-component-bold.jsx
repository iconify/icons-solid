import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/klh1ubb-j.css';
import '../../css/p/p3rtifb1j.css';
import '../../css/n/n1xiarj3v.css';
import '../../css/i/iqornucxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="klh1ubb-j"/><path class="p3rtifb1j"/><path class="n1xiarj3v"/><path class="iqornucxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:main-component-bold"} {...others} />);
}

export default Component;
