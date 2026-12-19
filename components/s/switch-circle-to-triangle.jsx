import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xas3ijtjt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xas3ijtjt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:switch-circle-to-triangle"} {...others} />);
}

export default Component;
