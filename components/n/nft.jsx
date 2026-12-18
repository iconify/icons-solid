import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hlj9rzbry.css';
import '../../css/c/cru297cxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hlj9rzbry"/><path class="cru297cxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:nft"} {...others} />);
}

export default Component;
