import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/bh5c3xtky.css';
import '../../css/b/b4u6tk2gq.css';
import '../../css/y/yg-6aobox.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGtUSfmbxc" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="bh5c3xtky"/></mask></defs><g mask="url(#SVGtUSfmbxc)"><path class="b4u6tk2gq"/></g><path class="yg-6aobox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:airplay"} {...others} />);
}

export default Component;
