import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f139-1b5k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f139-1b5k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:skew-y-filled"} {...others} />);
}

export default Component;
