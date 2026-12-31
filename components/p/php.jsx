import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k98hn4bha.css';
import '../../css/n/n7oxxi4jo.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="k98hn4bha"/><path class="n7oxxi4jo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:php"} {...others} />);
}

export default Component;
