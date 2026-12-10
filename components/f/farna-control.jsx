import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hvnw8qb1x.css';
import '../../css/p/p9h_apccy.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="hvnw8qb1x"/><path class="p9h_apccy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:farna-control"} {...others} />);
}

export default Component;
