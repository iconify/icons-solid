import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z55a7-b2c.css';
import '../../css/f/fdd2xlbwr.css';
import '../../css/q/qs4xx3flm.css';
import '../../css/t/tk18cub5x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k z55a7-b2c"/><path class="fdd2xlbwr wm-k"/><path class="qs4xx3flm wm-k"/><path class="tk18cub5x wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:trumpet"} {...others} />);
}

export default Component;
