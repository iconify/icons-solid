import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/viz64ttsi.css';
import '../../css/w/w4n30x6oz.css';
import '../../css/v/vent53b9a.css';
import '../../css/g/g68_embbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="viz64ttsi"/><path class="w4n30x6oz"/><path class="vent53b9a"/><path class="g68_embbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bill-2"} {...others} />);
}

export default Component;
