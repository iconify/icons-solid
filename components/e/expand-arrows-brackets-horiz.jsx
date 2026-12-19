import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pcnhk0b3i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pcnhk0b3i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:expand-arrows-brackets-horiz"} {...others} />);
}

export default Component;
