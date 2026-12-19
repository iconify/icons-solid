import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mu46dpbqk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mu46dpbqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:car-door-glass-down"} {...others} />);
}

export default Component;
