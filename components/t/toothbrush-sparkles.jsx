import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wgwwhtb3j.css';
import '../../css/s/serrct1kb.css';
import '../../css/r/rpr78cc7z.css';
import '../../css/n/nzpza6nbn.css';
import '../../css/e/ejc7sbawl.css';
import '../../css/b/blwy-3b4b.css';
import '../../css/e/egu6_yb9r.css';
import '../../css/z/zc3tm3bbb.css';
import '../../css/m/myel7ec0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wgwwhtb3j"/><path class="serrct1kb"/><path class="rpr78cc7z"/><path class="nzpza6nbn"/><path class="ejc7sbawl"/><path class="blwy-3b4b"/><path class="egu6_yb9r"/><path class="zc3tm3bbb"/><path class="myel7ec0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:toothbrush-sparkles"} {...others} />);
}

export default Component;
