import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vw62-r_3g.css';
import '../../css/d/dp1y96ldo.css';
import '../../css/i/i3oktacjn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vw62-r_3g wm-k"/><path class="dp1y96ldo wm-k"/><path class="i3oktacjn wm-deco"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:jalebi"} {...others} />);
}

export default Component;
