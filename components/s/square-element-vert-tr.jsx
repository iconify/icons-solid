import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/plu8-gb4l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="plu8-gb4l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-element-vert-tr"} {...others} />);
}

export default Component;
