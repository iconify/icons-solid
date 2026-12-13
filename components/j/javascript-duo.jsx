import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gr_fkb-md.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e35h1c2wu.css';
import '../../css/c/cjx71ielf.css';
import '../../css/q/q9n1-lbqv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gr_fkb-md secondary"/><g class="dt0cm9dhy primary"><path class="e35h1c2wu"/><path class="cjx71ielf"/><path class="q9n1-lbqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:javascript-duo"} {...others} />);
}

export default Component;
