import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xucbqc1sy.css';
import '../../css/w/wwg80xr7z.css';
import '../../css/e/e9mpo0bmd.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xucbqc1sy"/><path class="wwg80xr7z"/><path class="e9mpo0bmd"/><path class="cxjf4bc6z"/><path class="xucbqc1sy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:view-duotone"} {...others} />);
}

export default Component;
