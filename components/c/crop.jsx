import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jizz12bja.css';
import '../../css/q/qlf1agbab.css';
import '../../css/i/ikmiqdb4p.css';
import '../../css/p/p6gkfxtxf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGmqYFObDg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jizz12bja"/></mask></defs><g mask="url(#SVGmqYFObDg)" transform="translate(-.664 -.664)scale(1.083)"><path class="qlf1agbab"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="ikmiqdb4p"/><path transform="translate(-.664 -.664)scale(1.083)" class="p6gkfxtxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:crop"} {...others} />);
}

export default Component;
