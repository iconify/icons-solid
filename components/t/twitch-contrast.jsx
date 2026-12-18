import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/czrmo5bbe.css';
import '../../css/m/mbypo5bdf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="czrmo5bbe"/><path class="mbypo5bdf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:twitch-contrast"} {...others} />);
}

export default Component;
