import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/j/j0pt5_-5a.css';
import '../../css/h/hc8_qwb3k.css';
import '../../css/q/qtitroiku.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="j0pt5_-5a"/><path class="hc8_qwb3k"/><path class="qtitroiku"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mh-1x1"} {...others} />);
}

export default Component;
