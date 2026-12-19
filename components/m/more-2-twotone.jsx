import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8lm1_god.css';
import '../../css/p/pnh2m4gpx.css';
import '../../css/s/sw4v-vbpa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e8lm1_god"/><path class="pnh2m4gpx"/><path class="sw4v-vbpa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-2-twotone"} {...others} />);
}

export default Component;
