import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zlkwvnbhu.css';
import '../../css/t/t7ncz5hqw.css';
import '../../css/i/iwctq0b4z.css';
import '../../css/e/e7eylobvt.css';
import '../../css/j/jj77ftbun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="zlkwvnbhu"/><path clip-rule="evenodd" class="t7ncz5hqw"/><path class="iwctq0b4z"/><path class="e7eylobvt"/><path class="jj77ftbun"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-convert-bulk"} {...others} />);
}

export default Component;
