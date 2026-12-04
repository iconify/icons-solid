import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n9advcbul.css';
import '../../css/e/ehwd2nlol.css';
import '../../css/l/l5mfd2bpp.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="n9advcbul"/><path class="ehwd2nlol"/><path class="l5mfd2bpp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:livekit"} {...others} />);
}

export default Component;
