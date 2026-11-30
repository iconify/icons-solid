import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/afl3zhakc.css';
import '../../css/m/m4e_agzds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="afl3zhakc secondary"/><path class="m4e_agzds primary"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:history-pause-duotone"} {...others} />);
}

export default Component;
