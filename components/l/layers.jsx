import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/bnxu1abep.css';
import '../../css/n/nigg4kfxr.css';
import '../../css/w/w77hsbbjk.css';
import '../../css/c/c8zcvo_hk.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGJO5lcewF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="bnxu1abep"/></mask></defs><g mask="url(#SVGJO5lcewF)"><path class="nigg4kfxr"/></g><g mask="url(#SVGJO5lcewF)"><path class="w77hsbbjk"/></g><path class="c8zcvo_hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:layers"} {...others} />);
}

export default Component;
