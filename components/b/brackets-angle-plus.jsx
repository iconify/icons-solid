import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s8kp4hb9f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s8kp4hb9f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:brackets-angle-plus"} {...others} />);
}

export default Component;
