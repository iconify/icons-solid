import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/r8sv5osfn.css';
import '../../css/y/y0jvicbli.css';
import '../../css/j/j3la8jpnb.css';
import '../../css/x/xwh5j0bsd.css';
import '../../css/k/kfdgg91bl.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG8wyF9TvC" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="r8sv5osfn"/></mask><mask id="SVGQf9XLcUF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y0jvicbli"/></mask></defs><g mask="url(#SVGQf9XLcUF)"><g mask="url(#SVG8wyF9TvC)"><path class="j3la8jpnb"/></g></g><path class="xwh5j0bsd"/><path class="kfdgg91bl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:git-commit"} {...others} />);
}

export default Component;
