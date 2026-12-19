import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/seb3vwbru.css';
import '../../css/q/qwerqrvch.css';
import '../../css/l/lj8e57b1e.css';
import '../../css/m/m9c7tmsup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="seb3vwbru"/><path class="qwerqrvch"/><path class="lj8e57b1e"/><path class="m9c7tmsup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-send-bold"} {...others} />);
}

export default Component;
