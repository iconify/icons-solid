import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y3vg1-b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y3vg1-b5h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:file-sparkle"} {...others} />);
}

export default Component;
