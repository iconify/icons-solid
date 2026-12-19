import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/agyi8q74u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="agyi8q74u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:scan-close"} {...others} />);
}

export default Component;
