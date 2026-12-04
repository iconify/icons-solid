import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t1ur2f9ll.css';

const viewBox = {"width":560,"height":560};
const content = `<path clip-rule="evenodd" class="t1ur2f9ll"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:radius-light"} {...others} />);
}

export default Component;
