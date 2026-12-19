import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ywj8u5yiz.css';
import '../../css/m/mpq9yab4s.css';
import '../../css/i/ipcu0pn0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ywj8u5yiz"/><path class="mpq9yab4s"/><path class="ipcu0pn0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-outline"} {...others} />);
}

export default Component;
