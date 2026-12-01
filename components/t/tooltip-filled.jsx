import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vtb1_-bgt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vtb1_-bgt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:tooltip-filled"} {...others} />);
}

export default Component;
