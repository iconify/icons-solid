import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vow1pj53s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vow1pj53s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:couchbase-logo"} {...others} />);
}

export default Component;
