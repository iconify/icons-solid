import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xxdjqfbaf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xxdjqfbaf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:3-circles-triangle-branch"} {...others} />);
}

export default Component;
