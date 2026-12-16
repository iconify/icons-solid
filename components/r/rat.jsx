import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x3v7o-bkd.css';
import '../../css/b/b684c8i9k.css';
import '../../css/e/eks7ue5tq.css';
import '../../css/n/nng6wrtpd.css';
import '../../css/a/aohd_4h_t.css';
import '../../css/c/c_-_8ux6i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k x3v7o-bkd"/><path class="b684c8i9k wm-k"/><path class="eks7ue5tq wm-k"/><path class="nng6wrtpd wm-k"/><path class="aohd_4h_t wm-k"/><path class="c_-_8ux6i wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:rat"} {...others} />);
}

export default Component;
