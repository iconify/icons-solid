import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ue2rqgnyo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ue2rqgnyo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-close-quote-round"} {...others} />);
}

export default Component;
