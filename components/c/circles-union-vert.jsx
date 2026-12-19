import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h8u7eyuxh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h8u7eyuxh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circles-union-vert"} {...others} />);
}

export default Component;
