import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/udgt8jbvl.css';
import '../../css/d/dcnu9ccyf.css';
import '../../css/o/okcjb39hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="udgt8jbvl"/><path class="dcnu9ccyf"/><path class="okcjb39hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:speaker"} {...others} />);
}

export default Component;
