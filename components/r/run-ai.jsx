import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t2_pq3goz.css';
import '../../css/v/v27v-8bsy.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="t2_pq3goz"/><path class="v27v-8bsy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:run-ai"} {...others} />);
}

export default Component;
