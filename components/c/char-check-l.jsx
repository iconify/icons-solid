import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/leh3q6vtt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="leh3q6vtt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-check-l"} {...others} />);
}

export default Component;
