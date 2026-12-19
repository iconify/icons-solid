import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ewc7mbbph.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ewc7mbbph"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:flex-direction-column"} {...others} />);
}

export default Component;
