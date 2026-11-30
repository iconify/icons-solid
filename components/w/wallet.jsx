import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fj3f1ccgf.css';
import '../../css/t/tynygwbhs.css';
import '../../css/t/ty9x0eb4k.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGx4M4kevH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fj3f1ccgf"/></mask></defs><path class="tynygwbhs"/><g mask="url(#SVGx4M4kevH)"><path class="ty9x0eb4k"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:wallet"} {...others} />);
}

export default Component;
