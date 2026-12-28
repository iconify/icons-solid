import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m3x1hm6tb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m3x1hm6tb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:o2-arena"} {...others} />);
}

export default Component;
