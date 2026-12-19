import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d5pybqbcf.css';
import '../../css/p/pu_wsbbfk.css';
import '../../css/r/r8hkkpbpr.css';
import '../../css/c/cpuu75buo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d5pybqbcf"/><path class="pu_wsbbfk"/><path class="r8hkkpbpr"/><path class="cpuu75buo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-2-bulk"} {...others} />);
}

export default Component;
