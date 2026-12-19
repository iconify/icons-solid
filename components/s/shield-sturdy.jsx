import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mz2iiwb0a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mz2iiwb0a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shield-sturdy"} {...others} />);
}

export default Component;
