import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xantlpb-u.css';
import '../../css/z/zoxpwbb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="xantlpb-u"/><path class="zoxpwbb0y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:app-window-mac-plus-filled"} {...others} />);
}

export default Component;
