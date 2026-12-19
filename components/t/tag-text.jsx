import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s5q_fbcza.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s5q_fbcza"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:tag-text"} {...others} />);
}

export default Component;
