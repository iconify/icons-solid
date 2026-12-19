import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/neazaobgv.css';
import '../../css/a/adgsvxlot.css';
import '../../css/m/muh2glplc.css';
import '../../css/q/q2o8t6b7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="neazaobgv"/><path class="adgsvxlot"/><path class="muh2glplc"/><path class="q2o8t6b7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-circle-outline"} {...others} />);
}

export default Component;
