import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fohe5dbbp.css';
import '../../css/k/k9gzd-v4q.css';
import '../../css/u/ubnzcy32i.css';
import '../../css/w/wq9ugbbny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fohe5dbbp"/><path class="k9gzd-v4q"/><path class="ubnzcy32i"/><path class="wq9ugbbny"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:educare-ekt-outline"} {...others} />);
}

export default Component;
