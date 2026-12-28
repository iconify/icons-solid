import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/scsowbcsj.css';
import '../../css/y/y477-pbbl.css';
import '../../css/i/i5sxopb0b.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGl50d4bIq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="scsowbcsj"/></mask></defs><g mask="url(#SVGl50d4bIq)" transform="translate(-.664 -.664)scale(1.083)"><path class="y477-pbbl"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="i5sxopb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:phone-off"} {...others} />);
}

export default Component;
