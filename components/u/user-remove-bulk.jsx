import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sq0qj-baa.css';
import '../../css/m/mp_dgxbot.css';
import '../../css/z/z09_jkr6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sq0qj-baa"/><path class="mp_dgxbot"/><path class="z09_jkr6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-remove-bulk"} {...others} />);
}

export default Component;
