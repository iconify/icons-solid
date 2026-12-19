import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yd1m8m12t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yd1m8m12t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:heart-cross"} {...others} />);
}

export default Component;
