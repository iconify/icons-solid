import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hgu33rbzq.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="hgu33rbzq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:sign-with-flush-left-text-on-post"} {...others} />);
}

export default Component;
