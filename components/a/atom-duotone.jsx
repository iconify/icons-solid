import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ulvfk_bsb.css';
import '../../css/c/c9w9evh0k.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ulvfk_bsb"/><path class="c9w9evh0k"/><path class="cxjf4bc6z"/><path class="ulvfk_bsb"/><path class="c9w9evh0k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:atom-duotone"} {...others} />);
}

export default Component;
