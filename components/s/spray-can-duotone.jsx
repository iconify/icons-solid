import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lnl31e56i.css';
import '../../css/a/a201-ivug.css';
import '../../css/f/fp2a9tiaz.css';
import '../../css/g/g7mvj7bth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lnl31e56i"/><path class="a201-ivug"/><path class="fp2a9tiaz"/><path class="g7mvj7bth"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:spray-can-duotone"} {...others} />);
}

export default Component;
