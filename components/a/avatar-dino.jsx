import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rpdfiyboo.css';
import '../../css/r/rglu3gpid.css';
import '../../css/m/m3oaynjvc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rpdfiyboo wm-k"/><path class="rglu3gpid wm-k"/><path class="m3oaynjvc wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:avatar-dino"} {...others} />);
}

export default Component;
