import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yylawtbwu.css';
import '../../css/v/v5vgnjb7c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yylawtbwu"/><path class="v5vgnjb7c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:twitch-duo-stroke"} {...others} />);
}

export default Component;
