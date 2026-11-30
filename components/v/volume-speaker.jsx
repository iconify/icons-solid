import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jh8q0-0kt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jh8q0-0kt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:volume-speaker"} {...others} />);
}

export default Component;
