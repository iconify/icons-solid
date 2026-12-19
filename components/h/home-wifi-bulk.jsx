import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/txzaf1u5e.css';
import '../../css/l/lvzu5gxcn.css';
import '../../css/l/l2eqd7b0k.css';
import '../../css/i/ibbrs0bon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="txzaf1u5e"/><path class="lvzu5gxcn"/><path class="l2eqd7b0k"/><path class="ibbrs0bon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-wifi-bulk"} {...others} />);
}

export default Component;
