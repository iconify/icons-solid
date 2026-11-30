import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/q4jg5sbgf.css';
import '../../css/s/sl39r9f6k.css';
import '../../css/h/hfv7eudcd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGikSihbXd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q4jg5sbgf"/></mask></defs><g mask="url(#SVGikSihbXd)" transform="translate(-.664 -.664)scale(1.083)"><path class="sl39r9f6k"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="hfv7eudcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:inspect"} {...others} />);
}

export default Component;
