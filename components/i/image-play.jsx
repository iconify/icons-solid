import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xkaaui8kv.css';
import '../../css/p/ps21-wgtl.css';
import '../../css/c/cjeufchxw.css';
import '../../css/i/ibug3tbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xkaaui8kv"/><path class="ps21-wgtl"/><path class="cjeufchxw"/><path class="ibug3tbvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-play"} {...others} />);
}

export default Component;
