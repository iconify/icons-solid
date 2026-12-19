import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s1mgorbzc.css';
import '../../css/a/ath5u6ydn.css';
import '../../css/a/ame31xb3f.css';
import '../../css/x/xf8f3e6ax.css';
import '../../css/b/brokqlbmx.css';
import '../../css/u/uzu3trhaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s1mgorbzc"/><path class="ath5u6ydn"/><path class="ame31xb3f"/></g><path class="xf8f3e6ax"/><path class="brokqlbmx"/><path class="uzu3trhaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-text-duotone"} {...others} />);
}

export default Component;
