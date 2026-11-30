import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jz-x-kbks.css';
import '../../css/g/g-kxtub0i.css';
import '../../css/n/nkze_5bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jz-x-kbks"/><path class="jz-x-kbks"/><path class="g-kxtub0i"/><path class="nkze_5bra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:piggy-bank-duotone"} {...others} />);
}

export default Component;
