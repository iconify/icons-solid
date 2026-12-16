import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/ydjs4g28v.css';
import '../../css/v/vpkp_cd6f.css';
import '../../css/q/qzqzc57ct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k ydjs4g28v"/><path class="vpkp_cd6f"/><path class="qzqzc57ct wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:tickets-plane"} {...others} />);
}

export default Component;
