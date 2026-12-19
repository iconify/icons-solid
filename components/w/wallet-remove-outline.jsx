import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wy-cly0it.css';
import '../../css/z/zd70eebli.css';
import '../../css/l/l7gfy4baa.css';
import '../../css/j/jsrx77bdb.css';
import '../../css/b/buzh5lxlk.css';
import '../../css/m/m8tnlackc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wy-cly0it"/><path class="zd70eebli"/><path class="l7gfy4baa"/><path class="jsrx77bdb"/><path class="buzh5lxlk"/><path class="m8tnlackc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-remove-outline"} {...others} />);
}

export default Component;
