import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/efv08rb7d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y5mcnlb9h.css';
import '../../css/l/leqo6kb5z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="efv08rb7d secondary"/><g class="dt0cm9dhy primary"><path class="y5mcnlb9h"/><path class="leqo6kb5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:outlet-type-g-duo"} {...others} />);
}

export default Component;
