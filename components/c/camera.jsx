import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/vwhr6bbjq.css';
import '../../css/j/j43qq4b5u.css';
import '../../css/q/qxo-7thee.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGv1bvMcrY" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vwhr6bbjq"/></mask></defs><path transform="translate(-.664 -.664)scale(1.083)" class="j43qq4b5u"/><g mask="url(#SVGv1bvMcrY)" transform="translate(-.664 -.664)scale(1.083)"><path class="qxo-7thee"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:camera"} {...others} />);
}

export default Component;
