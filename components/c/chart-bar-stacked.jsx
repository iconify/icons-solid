import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/l/laifmypui.css';
import '../../css/h/h-c2kyb3w.css';
import '../../css/m/m8h0ulxpl.css';
import '../../css/n/nyh-ht3dk.css';
import '../../css/r/r5hifabpe.css';
import '../../css/g/ggkkd5b4i.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="laifmypui"/><path class="h-c2kyb3w"/><path class="m8h0ulxpl"/><path class="nyh-ht3dk"/><path class="r5hifabpe"/><path class="ggkkd5b4i"/><path class="xo2t0-a6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bar-stacked"} {...others} />);
}

export default Component;
