import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/l/lnk-hdbdc.css';
import '../../css/j/jf9gghqpd.css';
import '../../css/m/mceunizds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="lnk-hdbdc"/><path class="jf9gghqpd"/><path class="mceunizds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xiaomi-bulk"} {...others} />);
}

export default Component;
