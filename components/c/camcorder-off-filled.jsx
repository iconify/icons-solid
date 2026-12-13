import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h52xdv6wx.css';
import '../../css/y/ykvuddmeu.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="h52xdv6wx"/><path class="ykvuddmeu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:camcorder-off-filled"} {...others} />);
}

export default Component;
