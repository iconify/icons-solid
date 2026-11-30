import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uo675im5b.css';
import '../../css/b/byew5wbfd.css';
import '../../css/r/rl2_6crqe.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGkqJ0ncVz" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uo675im5b"/></mask></defs><g mask="url(#SVGkqJ0ncVz)" transform="translate(-.664 -.664)scale(1.083)"><path class="byew5wbfd"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="rl2_6crqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:user"} {...others} />);
}

export default Component;
