import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eiua0bcbz.css';
import '../../css/p/pt6eikbjg.css';
import '../../css/a/akf92jbal.css';
import '../../css/y/ypvgc3y1r.css';
import '../../css/w/wnpm26b2t.css';
import '../../css/g/g3uqxk3sc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="eiua0bcbz"/><path class="pt6eikbjg"/><path class="akf92jbal"/><path class="ypvgc3y1r"/><path class="wnpm26b2t"/><path class="g3uqxk3sc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-2-bulk"} {...others} />);
}

export default Component;
