import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/shn5xo4im.css';
import '../../css/f/fuot-hbot.css';
import '../../css/q/qk4s1-bgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="shn5xo4im"/><path class="fuot-hbot"/><path class="qk4s1-bgy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:screwdriver"} {...others} />);
}

export default Component;
