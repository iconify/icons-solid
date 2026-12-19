import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u-r1uywqu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u-r1uywqu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:3-circles-connect-5"} {...others} />);
}

export default Component;
