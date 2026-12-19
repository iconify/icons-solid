import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v4jmx9w9l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v4jmx9w9l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-chevron-up-right-down-left"} {...others} />);
}

export default Component;
