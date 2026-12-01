import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f09-h-bcj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f09-h-bcj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:highlight-filled"} {...others} />);
}

export default Component;
