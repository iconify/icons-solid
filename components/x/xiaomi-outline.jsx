import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lnk-hdbdc.css';
import '../../css/j/jf9gghqpd.css';
import '../../css/m/mceunizds.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lnk-hdbdc"/><path class="jf9gghqpd"/><path class="mceunizds"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xiaomi-outline"} {...others} />);
}

export default Component;
