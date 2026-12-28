import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q8sypn-vt.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="q8sypn-vt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:phone-right-beside-pencil"} {...others} />);
}

export default Component;
