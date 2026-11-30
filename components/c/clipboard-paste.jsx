import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/w/wnwv1zbek.css';
import '../../css/h/herpsrbdf.css';
import '../../css/o/ozact8b8k.css';
import '../../css/h/h20z-2m-v.css';
import '../../css/e/en5nhc2yy.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGUFgTQbCv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wnwv1zbek"/></mask></defs><g mask="url(#SVGUFgTQbCv)"><path class="herpsrbdf"/></g><path class="ozact8b8k"/><path class="h20z-2m-v"/><path class="en5nhc2yy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:clipboard-paste"} {...others} />);
}

export default Component;
