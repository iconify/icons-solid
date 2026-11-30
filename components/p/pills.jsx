import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xl0tp_bns.css';
import '../../css/v/vzdhyhbmj.css';
import '../../css/b/b-ezd7-ff.css';
import '../../css/k/k-f1erb2b.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGCC8R9bLJ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xl0tp_bns"/></mask></defs><g mask="url(#SVGCC8R9bLJ)"><path class="vzdhyhbmj"/></g><path class="b-ezd7-ff"/><path class="k-f1erb2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:pills"} {...others} />);
}

export default Component;
