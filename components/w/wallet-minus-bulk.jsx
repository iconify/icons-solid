import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e31z4xn0h.css';
import '../../css/e/e7wxk9hox.css';
import '../../css/w/w62k90utt.css';
import '../../css/e/ecsah4b4i.css';
import '../../css/b/b2zwcybmi.css';
import '../../css/u/up58dw-cv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e31z4xn0h"/><path class="e7wxk9hox"/><path class="w62k90utt"/><path class="ecsah4b4i"/><path class="b2zwcybmi"/><path class="up58dw-cv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-minus-bulk"} {...others} />);
}

export default Component;
