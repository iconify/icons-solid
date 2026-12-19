import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f58wljz6h.css';
import '../../css/q/qmwcflb9a.css';
import '../../css/u/ufx-8obfo.css';
import '../../css/v/vmenvrbbg.css';
import '../../css/a/ap9ukyb5e.css';
import '../../css/l/lgj11rbhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f58wljz6h"/><path class="qmwcflb9a"/><path class="ufx-8obfo"/><path class="vmenvrbbg"/><path class="ap9ukyb5e"/><path class="lgj11rbhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-circle-bulk"} {...others} />);
}

export default Component;
