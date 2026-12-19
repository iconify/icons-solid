import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ru-3jvluy.css';
import '../../css/z/zribccz2z.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/n/n_63kaczn.css';
import '../../css/t/tbbq2qbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ru-3jvluy"/><path class="zribccz2z"/><path class="vi8b0_bok"/><path class="n_63kaczn"/><path class="tbbq2qbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-bulk"} {...others} />);
}

export default Component;
