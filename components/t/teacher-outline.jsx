import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eh-ijievl.css';
import '../../css/v/vjz9abclg.css';
import '../../css/i/insz7ibhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="eh-ijievl"/><path class="vjz9abclg"/><path class="insz7ibhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:teacher-outline"} {...others} />);
}

export default Component;
