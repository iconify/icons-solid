import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j0rf6s31i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j0rf6s31i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:gymnastics"} {...others} />);
}

export default Component;
