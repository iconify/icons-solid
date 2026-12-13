import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3vur3bfz.css';
import '../../css/w/wuuhh-dyo.css';
import '../../css/q/q6z3tabqm.css';
import '../../css/b/br-4w5bcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r3vur3bfz"/><path class="wuuhh-dyo"/><path class="q6z3tabqm"/><path class="br-4w5bcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:brand-kali-linux"} {...others} />);
}

export default Component;
