import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/o/ogahqnwjw.css';
import '../../css/r/r0vgt4upi.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="ogahqnwjw"/><path class="r0vgt4upi"/><path class="ot8yzyb7e"/><path class="ogahqnwjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-user-duotone"} {...others} />);
}

export default Component;
