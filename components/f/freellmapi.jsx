import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s_n3xpb7g.css';
import '../../css/v/v-153qb8a.css';
import '../../css/d/dq01ujb0h.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="s_n3xpb7g"/><circle class="v-153qb8a"/><path class="dq01ujb0h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:freellmapi"} {...others} />);
}

export default Component;
