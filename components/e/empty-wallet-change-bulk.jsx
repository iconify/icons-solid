import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ajavd3dij.css';
import '../../css/p/pfz5lntee.css';
import '../../css/h/h4v2tnb-c.css';
import '../../css/l/lblxk3kne.css';
import '../../css/o/o0_jbabtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ajavd3dij"/><path class="pfz5lntee"/><path class="h4v2tnb-c"/><path class="lblxk3kne"/><path class="o0_jbabtw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-change-bulk"} {...others} />);
}

export default Component;
