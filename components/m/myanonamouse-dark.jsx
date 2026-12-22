import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nu-4kv0cs.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="nu-4kv0cs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:myanonamouse-dark"} {...others} />);
}

export default Component;
