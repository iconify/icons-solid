import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/z59met0gm.css';
import '../../css/k/kd_qu9bny.css';
import '../../css/j/jk3u1072r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="z59met0gm"/><path class="z59met0gm"/><path class="kd_qu9bny"/><path class="jk3u1072r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:code"} {...others} />);
}

export default Component;
