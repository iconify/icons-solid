import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/dccobwjld.css';
import '../../css/d/dnfrg0vkt.css';
import '../../css/o/o4z42acic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="dccobwjld"/><path class="dnfrg0vkt"/><path class="o4z42acic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-badge"} {...others} />);
}

export default Component;
