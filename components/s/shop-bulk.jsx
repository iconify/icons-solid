import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b7f6ryiuq.css';
import '../../css/g/gjtq48bji.css';
import '../../css/a/aqjj-vzda.css';
import '../../css/c/ceoxl_vsf.css';
import '../../css/t/t23hesynx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b7f6ryiuq"/><path class="gjtq48bji"/><path class="aqjj-vzda"/><path class="ceoxl_vsf"/><path class="t23hesynx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-bulk"} {...others} />);
}

export default Component;
