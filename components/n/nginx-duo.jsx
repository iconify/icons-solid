import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r3mj8-f3y.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t0jx3jbag.css';
import '../../css/l/lpty3mbxs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r3mj8-f3y secondary"/><g class="dt0cm9dhy primary"><path class="t0jx3jbag"/><path class="lpty3mbxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:nginx-duo"} {...others} />);
}

export default Component;
