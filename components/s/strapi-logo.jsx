import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e9pc3w1oq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e9pc3w1oq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:strapi-logo"} {...others} />);
}

export default Component;
