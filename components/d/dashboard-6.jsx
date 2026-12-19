import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/futh3r-ac.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="futh3r-ac"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:dashboard-6"} {...others} />);
}

export default Component;
