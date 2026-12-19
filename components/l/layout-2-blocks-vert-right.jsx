import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z6tezkbcj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z6tezkbcj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-2-blocks-vert-right"} {...others} />);
}

export default Component;
