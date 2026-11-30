import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bufgiebjd.css';
import '../../css/u/ureyv6b-s.css';
import '../../css/s/swzn-tebp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bufgiebjd"/><path class="ureyv6b-s"/><path class="swzn-tebp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:car-battery"} {...others} />);
}

export default Component;
