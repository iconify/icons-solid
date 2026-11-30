import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/djvn2lbsp.css';
import '../../css/t/t9vny28ww.css';
import '../../css/p/pfpu_3ppl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="djvn2lbsp"/><path class="t9vny28ww"/><path class="pfpu_3ppl"/><path class="djvn2lbsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:octagon-alert-duotone"} {...others} />);
}

export default Component;
