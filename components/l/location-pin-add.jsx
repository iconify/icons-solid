import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yxeivzb0o.css';
import '../../css/y/ym5dyuy9h.css';
import '../../css/o/opysxtbvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="yxeivzb0o"/><path class="ym5dyuy9h"/><path class="opysxtbvq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:location-pin-add"} {...others} />);
}

export default Component;
