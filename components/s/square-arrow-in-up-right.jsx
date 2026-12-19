import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rzjeq1b3u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rzjeq1b3u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-arrow-in-up-right"} {...others} />);
}

export default Component;
