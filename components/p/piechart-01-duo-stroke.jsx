import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ccfpb9btq.css';
import '../../css/y/yismn31ky.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ccfpb9btq"/><path class="yismn31ky"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:piechart-01-duo-stroke"} {...others} />);
}

export default Component;
