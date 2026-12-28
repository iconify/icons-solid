import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/owwq7pufv.css';
import '../../css/n/nk2j5jygn.css';
import '../../css/r/rhw4a5ith.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="owwq7pufv"/><path class="nk2j5jygn"/><path class="rhw4a5ith"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:charger"} {...others} />);
}

export default Component;
