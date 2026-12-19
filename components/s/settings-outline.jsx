import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k65mb5b4c.css';
import '../../css/m/mqqs0ub8e.css';
import '../../css/d/dq06218le.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k65mb5b4c"/><path class="mqqs0ub8e"/><path class="dq06218le"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:settings-outline"} {...others} />);
}

export default Component;
