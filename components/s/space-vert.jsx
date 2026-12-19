import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i2j4wv7aj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i2j4wv7aj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:space-vert"} {...others} />);
}

export default Component;
