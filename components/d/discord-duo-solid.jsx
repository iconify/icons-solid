import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ix4-lmmbz.css';
import '../../css/u/us1c4ob9s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ix4-lmmbz"/><path class="us1c4ob9s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:discord-duo-solid"} {...others} />);
}

export default Component;
