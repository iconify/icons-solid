import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e8yv5n4cm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e8yv5n4cm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cursor-arrow"} {...others} />);
}

export default Component;
