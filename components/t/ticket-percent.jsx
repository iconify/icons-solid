import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/grs9mk8-u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="grs9mk8-u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:ticket-percent"} {...others} />);
}

export default Component;
