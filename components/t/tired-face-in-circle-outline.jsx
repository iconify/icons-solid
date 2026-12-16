import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yq3ntjo_p.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="yq3ntjo_p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:tired-face-in-circle-outline"} {...others} />);
}

export default Component;
