import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/je3jtvurn.css';
import '../../css/f/fbiyhybla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="je3jtvurn"/><path class="fbiyhybla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flag-2"} {...others} />);
}

export default Component;
