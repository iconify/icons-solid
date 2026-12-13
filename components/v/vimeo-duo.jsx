import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pi7iizbfw.css';
import '../../css/x/xgamuhyoh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pi7iizbfw secondary"/><path class="primary xgamuhyoh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:vimeo-duo"} {...others} />);
}

export default Component;
