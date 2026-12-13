import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d468q477d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a7-w2521c.css';
import '../../css/d/dtf5bxb-p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d468q477d secondary"/><g class="dt0cm9dhy primary"><path class="a7-w2521c"/><path class="dtf5bxb-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mastercard-duo"} {...others} />);
}

export default Component;
