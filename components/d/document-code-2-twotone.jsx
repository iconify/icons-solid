import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qtcxjhbhr.css';
import '../../css/d/dsp5x4bdt.css';
import '../../css/b/bouwfs-9k.css';
import '../../css/w/w7x39ibnn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qtcxjhbhr"/><path class="dsp5x4bdt"/><path class="bouwfs-9k"/><path class="w7x39ibnn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code-2-twotone"} {...others} />);
}

export default Component;
