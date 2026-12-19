import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w6-e1vkxt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w6-e1vkxt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:boolean-subtract-back"} {...others} />);
}

export default Component;
