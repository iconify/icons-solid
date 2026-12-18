import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yr_trnf9u.css';
import '../../css/p/pc0kf15yo.css';
import '../../css/e/e3o6ilvpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="yr_trnf9u"/><path class="pc0kf15yo"/><path class="e3o6ilvpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:expand-bottom"} {...others} />);
}

export default Component;
