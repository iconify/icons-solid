import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ca63y9bta.css';
import '../../css/e/e18oudbyv.css';
import '../../css/h/hpfm8loff.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ca63y9bta"/><path class="e18oudbyv"/><path class="hpfm8loff"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:shuttlecock-duotone"} {...others} />);
}

export default Component;
