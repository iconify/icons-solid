import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yt0i_0bln.css';
import '../../css/o/ovb-0ccja.css';
import '../../css/o/ovpr3cbdt.css';
import '../../css/a/amorn7bak.css';
import '../../css/v/vzs8t8biq.css';
import '../../css/x/xgir3kr2x.css';
import '../../css/t/th93at9_v.css';
import '../../css/y/yloa44f4z.css';
import '../../css/x/xpid4yb1g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k yt0i_0bln"/><path class="ovb-0ccja wm-k"/><path class="ovpr3cbdt wm-a"/><path class="amorn7bak wm-a"/><path class="vzs8t8biq wm-a"/><path class="wm-a xgir3kr2x"/><path class="th93at9_v wm-s"/><path class="wm-s yloa44f4z"/><path class="wm-s xpid4yb1g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:holi-splash"} {...others} />);
}

export default Component;
