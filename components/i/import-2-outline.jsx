import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gmgdzmbib.css';
import '../../css/i/iauymmb4t.css';
import '../../css/x/xvs_zztsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gmgdzmbib"/><path class="iauymmb4t"/><path class="xvs_zztsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-2-outline"} {...others} />);
}

export default Component;
