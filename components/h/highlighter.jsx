import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hequojbet.css';
import '../../css/m/m2qrtccvn.css';
import '../../css/a/a-2zli9ba.css';
import '../../css/b/bfv25gtah.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGqorzIXxv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hequojbet"/></mask></defs><g mask="url(#SVGqorzIXxv)" transform="translate(-.664 -.664)scale(1.083)"><path class="m2qrtccvn"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="a-2zli9ba"/><path transform="translate(-.664 -.664)scale(1.083)" class="bfv25gtah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:highlighter"} {...others} />);
}

export default Component;
