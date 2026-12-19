import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d4f8wlbsq.css';
import '../../css/i/i1j1nusnz.css';
import '../../css/x/xjlhgn6jt.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d4f8wlbsq"/><path class="i1j1nusnz"/><path class="xjlhgn6jt"/><path class="yamg4jbks"/><path class="u4_561ami"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-forbidden-bulk"} {...others} />);
}

export default Component;
