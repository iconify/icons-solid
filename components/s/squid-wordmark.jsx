import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nz9fu-upv.css';
import '../../css/g/git8t1byc.css';
import '../../css/m/memt187ms.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="nz9fu-upv"/><path class="git8t1byc"/><path class="memt187ms"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:squid-wordmark"} {...others} />);
}

export default Component;
