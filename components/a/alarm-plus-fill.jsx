import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p2rc6rbjk.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="p2rc6rbjk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:alarm-plus-fill"} {...others} />);
}

export default Component;
