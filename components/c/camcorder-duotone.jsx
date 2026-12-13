import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jwmajxb9o.css';
import '../../css/f/fyho2mbio.css';
import '../../css/a/aflaz_b9j.css';
import '../../css/g/gdc074b0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jwmajxb9o"/><path class="fyho2mbio"/><path class="aflaz_b9j"/><path class="gdc074b0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:camcorder-duotone"} {...others} />);
}

export default Component;
