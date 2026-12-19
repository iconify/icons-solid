import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r84qdub1j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g5hu45bgh.css';
import '../../css/r/rpkvy4qem.css';
import '../../css/i/i7t6vcqpv.css';
import '../../css/i/i6-3pmf6s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r84qdub1j secondary"/><g class="dt0cm9dhy primary"><path class="g5hu45bgh"/><path class="rpkvy4qem"/><path class="i7t6vcqpv"/><path class="i6-3pmf6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circuit-led-duo"} {...others} />);
}

export default Component;
