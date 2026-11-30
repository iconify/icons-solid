import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nl_ai7b3v.css';
import '../../css/l/lzsvzz55t.css';
import '../../css/h/h-9aqjbwa.css';
import '../../css/w/w8d6txbey.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nl_ai7b3v"/><path class="nl_ai7b3v"/><path class="lzsvzz55t"/><path class="h-9aqjbwa"/><path class="w8d6txbey"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ticket-duotone"} {...others} />);
}

export default Component;
