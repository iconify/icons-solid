import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/errcidc2i.css';
import '../../css/x/xjfsu9b4a.css';
import '../../css/y/yvw_sxbcs.css';
import '../../css/j/j3dv6ibip.css';
import '../../css/f/f-e53yz2t.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGbguqkbYh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="errcidc2i"/></mask><mask id="SVG8iAUFeuM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xjfsu9b4a"/></mask></defs><g mask="url(#SVG8iAUFeuM)"><g mask="url(#SVGbguqkbYh)"><path class="yvw_sxbcs"/></g></g><g mask="url(#SVG8iAUFeuM)"><path class="j3dv6ibip"/></g><path class="f-e53yz2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cup-soda"} {...others} />);
}

export default Component;
