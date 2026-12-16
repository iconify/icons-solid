import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/npkk5food.css';
import '../../css/x/xufou-bbi.css';
import '../../css/m/mhocilbxr.css';
import '../../css/g/gybd_cucs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="npkk5food wm-k"/><path class="wm-k xufou-bbi"/><path class="mhocilbxr wm-k"/><path class="gybd_cucs wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:keyboard-off"} {...others} />);
}

export default Component;
