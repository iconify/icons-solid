import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/u/unh4hegot.css';
import '../../css/a/aao9s1bvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><g class="q6jngzbaq"><path class="unh4hegot"/><path class="aao9s1bvw"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-remove-twotone"} {...others} />);
}

export default Component;
