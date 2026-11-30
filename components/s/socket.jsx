import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/sq808vbys.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/d/dae0-lcqj.css';
import '../../css/x/xqe6okbhf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGn6qJTowM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="sq808vbys"/></mask></defs><g mask="url(#SVGn6qJTowM)" transform="translate(-.664 -.664)scale(1.083)"><path class="vz90_0bsl"/></g><g mask="url(#SVGn6qJTowM)" transform="translate(-.664 -.664)scale(1.083)"><path class="dae0-lcqj"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="xqe6okbhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:socket"} {...others} />);
}

export default Component;
