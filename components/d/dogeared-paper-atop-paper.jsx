import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d_238-bgm.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="d_238-bgm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:dogeared-paper-atop-paper"} {...others} />);
}

export default Component;
