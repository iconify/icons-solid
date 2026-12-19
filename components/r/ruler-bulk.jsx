import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c0hiksbuy.css';
import '../../css/a/ab3rd1ajj.css';
import '../../css/u/u8duaewji.css';
import '../../css/x/x8b-gdbns.css';
import '../../css/y/yh6_79bjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c0hiksbuy"/><path class="ab3rd1ajj"/><path class="u8duaewji"/><path class="x8b-gdbns"/><path class="yh6_79bjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-bulk"} {...others} />);
}

export default Component;
