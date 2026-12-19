import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pd7jj_eim.css';
import '../../css/x/xjguopb4a.css';
import '../../css/n/ng179eb-b.css';
import '../../css/t/t-olekbbn.css';
import '../../css/r/r_ed7vb6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pd7jj_eim"/><path class="xjguopb4a"/><path class="ng179eb-b"/><path class="t-olekbbn"/><path class="r_ed7vb6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-bold"} {...others} />);
}

export default Component;
