import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/x/xcfpvdbzd.css';
import '../../css/h/heu3j9b6l.css';
import '../../css/o/oqxnl1oav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="xcfpvdbzd"/><path class="heu3j9b6l"/><path class="oqxnl1oav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tag-3"} {...others} />);
}

export default Component;
