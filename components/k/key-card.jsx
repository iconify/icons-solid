import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/un0oovbnu.css';
import '../../css/j/jyq-blb_p.css';
import '../../css/x/xvkj-9bfc.css';
import '../../css/v/vm9g54-hs.css';
import '../../css/u/uvj-glbmb.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGXP7pgEDI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="un0oovbnu"/></mask></defs><g mask="url(#SVGXP7pgEDI)"><path class="jyq-blb_p"/></g><path class="xvkj-9bfc"/><path class="vm9g54-hs"/><path class="uvj-glbmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:key-card"} {...others} />);
}

export default Component;
