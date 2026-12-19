import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rvu0f4zsi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oqf8l1t2k.css';
import '../../css/l/lyobr0b6f.css';
import '../../css/r/roniaxb7d.css';
import '../../css/x/xkwmx0bja.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rvu0f4zsi secondary"/><g class="dt0cm9dhy primary"><path class="oqf8l1t2k"/><path class="lyobr0b6f"/><path class="roniaxb7d"/><path class="xkwmx0bja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circle-dollar-sign-off-duo"} {...others} />);
}

export default Component;
