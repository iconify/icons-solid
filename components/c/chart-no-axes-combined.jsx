import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vhf3_kexp.css';
import '../../css/y/yd4qsui5t.css';
import '../../css/r/r92ux-bii.css';
import '../../css/o/o-36rtbpi.css';
import '../../css/n/nr_c3bb1l.css';
import '../../css/p/pvig-xbau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vhf3_kexp"/><path class="yd4qsui5t"/><path class="r92ux-bii"/><path class="o-36rtbpi"/><path class="nr_c3bb1l"/><path class="pvig-xbau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-no-axes-combined"} {...others} />);
}

export default Component;
