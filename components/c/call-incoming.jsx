import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/n/n-u13fb1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="n-u13fb1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-incoming"} {...others} />);
}

export default Component;
