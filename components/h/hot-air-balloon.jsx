import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ej6ji1b0e.css';
import '../../css/d/d91bljbys.css';
import '../../css/y/yij0pkb1b.css';
import '../../css/b/bx7ke8jsg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGzPsRoyxl" clipPathUnits="userSpaceOnUse"><path class="ej6ji1b0e"/></clipPath></defs><path class="d91bljbys"/><g clip-path="url(#SVGzPsRoyxl)"><path class="yij0pkb1b"/></g><path class="bx7ke8jsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hot-air-balloon"} {...others} />);
}

export default Component;
