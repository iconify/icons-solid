import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/iye-e1fiw.css';
import '../../css/m/m--nscbpy.css';
import '../../css/m/mkur1btmx.css';
import '../../css/q/qt41z6g6b.css';
import '../../css/n/np8bw0btd.css';
import '../../css/l/ls59x0blp.css';
import '../../css/a/a3-_llbfd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGJAavWc3f" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="iye-e1fiw"/></mask><mask id="SVGAeR8EKmO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m--nscbpy"/></mask><mask id="SVGrTLW3cro" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="mkur1btmx"/></mask></defs><g mask="url(#SVGrTLW3cro)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGAeR8EKmO)"><g mask="url(#SVGJAavWc3f)"><path class="qt41z6g6b"/></g></g></g><g mask="url(#SVGrTLW3cro)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGAeR8EKmO)"><path class="np8bw0btd"/></g></g><g mask="url(#SVGrTLW3cro)" transform="translate(-.664 -.664)scale(1.083)"><path class="ls59x0blp"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="a3-_llbfd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:layout-dashboard"} {...others} />);
}

export default Component;
