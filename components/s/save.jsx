import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n_om98bia.css';
import '../../css/q/qxz9d4b-m.css';
import '../../css/r/rmmgd3b5u.css';
import '../../css/n/n6i28jb3j.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGlgzp7bGN" clipPathUnits="userSpaceOnUse"><path class="n_om98bia"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="qxz9d4b-m"/><g clip-path="url(#SVGlgzp7bGN)" transform="translate(-.664 -.664)scale(1.083)"><path class="rmmgd3b5u"/></g><g clip-path="url(#SVGlgzp7bGN)" transform="translate(-.664 -.664)scale(1.083)"><path class="n6i28jb3j"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:save"} {...others} />);
}

export default Component;
