import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fapbpopjm.css';
import '../../css/x/xuub-bckj.css';
import '../../css/w/wx80hri2d.css';
import '../../css/o/ookc9kbsh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGI9GPZbWX" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fapbpopjm"/></mask></defs><g mask="url(#SVGI9GPZbWX)"><path class="xuub-bckj"/></g><g mask="url(#SVGI9GPZbWX)"><path class="wx80hri2d"/></g><path class="ookc9kbsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:notebook"} {...others} />);
}

export default Component;
