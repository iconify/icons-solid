import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/izbtncb0t.css';
import '../../css/x/xp-_39bux.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="izbtncb0t"/><path class="xp-_39bux"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:netmedic"} {...others} />);
}

export default Component;
