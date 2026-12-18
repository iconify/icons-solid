import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/f/ftnn9wfoh.css';
import '../../css/j/ji5acqbnr.css';
import '../../css/e/edxnb2met.css';
import '../../css/u/ua10nn2pp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="ftnn9wfoh"/><path class="ji5acqbnr"/></g><path class="edxnb2met"/><path class="ua10nn2pp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-circle-duo-solid"} {...others} />);
}

export default Component;
