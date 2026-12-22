import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l0-heisbr.css';
import '../../css/n/nygcshbpy.css';
import '../../css/i/iogsahb3j.css';
import '../../css/b/byw5_3baq.css';
import '../../css/e/emoy9fbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="l0-heisbr"/><path class="nygcshbpy"/><path class="iogsahb3j"/><path class="byw5_3baq"/><path class="emoy9fbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:clipboard-clock-duotone"} {...others} />);
}

export default Component;
