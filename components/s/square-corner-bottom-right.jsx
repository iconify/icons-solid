import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vbmz4_5ve.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vbmz4_5ve"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:square-corner-bottom-right"} {...others} />);
}

export default Component;
