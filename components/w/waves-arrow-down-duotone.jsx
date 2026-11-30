import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wso8pubfj.css';
import '../../css/g/glq2j_b5k.css';
import '../../css/f/fg4m7wbof.css';
import '../../css/i/iphaof_6c.css';
import '../../css/l/l4w2qgb5x.css';
import '../../css/g/gyr7e8bxm.css';
import '../../css/s/s4b70qbku.css';
import '../../css/g/ga_2v9b1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wso8pubfj"/><path class="glq2j_b5k"/><path class="fg4m7wbof"/><path class="iphaof_6c"/><path class="l4w2qgb5x"/><path class="gyr7e8bxm"/><path class="s4b70qbku"/><path class="ga_2v9b1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-arrow-down-duotone"} {...others} />);
}

export default Component;
