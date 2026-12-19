import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/c/c0oc2626c.css';
import '../../css/o/o-r52p-ud.css';
import '../../css/e/eiyg1ibcn.css';
import '../../css/u/uqiuzv4ch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="c0oc2626c"/><path class="o-r52p-ud"/><path class="eiyg1ibcn"/><path class="uqiuzv4ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask-3-outline"} {...others} />);
}

export default Component;
