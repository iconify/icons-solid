import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eit5zccsw.css';
import '../../css/c/c-fm8xo4c.css';
import '../../css/g/gif758bvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="eit5zccsw"/><path class="c-fm8xo4c"/><path class="gif758bvi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-2-outline"} {...others} />);
}

export default Component;
