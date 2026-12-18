import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lu03ppbuo.css';
import '../../css/j/jhajdy5bb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lu03ppbuo"/><path class="jhajdy5bb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:twitter-duo-solid"} {...others} />);
}

export default Component;
