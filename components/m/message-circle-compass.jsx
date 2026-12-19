import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d-s07u6gn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d-s07u6gn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:message-circle-compass"} {...others} />);
}

export default Component;
