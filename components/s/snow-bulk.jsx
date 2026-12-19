import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zh4435b7k.css';
import '../../css/g/grc069aut.css';
import '../../css/h/hi0ucwbmz.css';
import '../../css/t/t-0axj6wl.css';
import '../../css/l/lia6_29be.css';
import '../../css/w/wzexwqb5j.css';
import '../../css/n/nx3hk3bge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zh4435b7k"/><path class="grc069aut"/><path class="hi0ucwbmz"/><path class="t-0axj6wl"/><path class="lia6_29be"/><path class="wzexwqb5j"/><path class="nx3hk3bge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:snow-bulk"} {...others} />);
}

export default Component;
