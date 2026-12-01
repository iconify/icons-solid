import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bj4uw3k2v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bj4uw3k2v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:qbittorrent"} {...others} />);
}

export default Component;
