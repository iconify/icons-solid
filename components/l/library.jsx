import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fa-_xfbms.css';
import '../../css/j/j5uts2szr.css';
import '../../css/x/x40g12bym.css';
import '../../css/y/y_0ykxnkp.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGQGbm3dUk" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fa-_xfbms"/></mask></defs><g mask="url(#SVGQGbm3dUk)"><path class="j5uts2szr"/></g><g mask="url(#SVGQGbm3dUk)"><path class="x40g12bym"/></g><path class="y_0ykxnkp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:library"} {...others} />);
}

export default Component;
