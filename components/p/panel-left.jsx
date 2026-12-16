import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w62rbhb_i.css';
import '../../css/x/xprcc_b9o.css';
import '../../css/x/x0xcyt6jk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w62rbhb_i wm-k"/><path class="wm-k xprcc_b9o"/><path class="wm-a x0xcyt6jk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:panel-left"} {...others} />);
}

export default Component;
