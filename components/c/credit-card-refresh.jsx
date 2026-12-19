import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hn1wb4bdh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hn1wb4bdh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:credit-card-refresh"} {...others} />);
}

export default Component;
