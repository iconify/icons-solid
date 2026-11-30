import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/c/cnjh1eb5e.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/w/w0bttybli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="cnjh1eb5e"/><path class="ot8yzyb7e"/><path class="w0bttybli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-down-duotone"} {...others} />);
}

export default Component;
