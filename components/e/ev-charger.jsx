import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gd200fb-l.css';
import '../../css/a/alw4oxb8k.css';
import '../../css/s/saic09bte.css';
import '../../css/n/nqdpnlb9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gd200fb-l"/><path class="alw4oxb8k"/><path class="saic09bte"/><path class="nqdpnlb9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ev-charger"} {...others} />);
}

export default Component;
