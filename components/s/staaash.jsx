import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v6h19megd.css';
import '../../css/u/us-z90bou.css';
import '../../css/o/od-kmubqo.css';
import '../../css/h/hn3hlsbfy.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v6h19megd"/><rect class="us-z90bou"/><path class="od-kmubqo"/><rect class="hn3hlsbfy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:staaash"} {...others} />);
}

export default Component;
