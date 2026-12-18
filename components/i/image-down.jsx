import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gstr1rbxr.css';
import '../../css/s/sozjuj7se.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/g/gh94tgb8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gstr1rbxr"/><path class="sozjuj7se"/><path class="tgic7sbbo"/><path class="gh94tgb8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-down"} {...others} />);
}

export default Component;
