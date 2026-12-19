import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/li_cz1brj.css';
import '../../css/s/sh9kjbbfx.css';
import '../../css/l/l1ruhvbut.css';
import '../../css/m/mvkklacvi.css';
import '../../css/l/lyvy091mr.css';
import '../../css/y/ymz8cv61w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="li_cz1brj"/><path class="sh9kjbbfx"/><path class="l1ruhvbut"/><path class="mvkklacvi"/><path class="lyvy091mr"/><path class="ymz8cv61w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrow-outline"} {...others} />);
}

export default Component;
