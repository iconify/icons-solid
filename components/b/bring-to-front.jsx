import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/akey3r6gv.css';
import '../../css/m/m5fbok6pf.css';
import '../../css/k/kykcxwb2s.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGAzDQcebq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="akey3r6gv"/></mask></defs><g mask="url(#SVGAzDQcebq)" transform="translate(-.664 -.664)scale(1.083)"><path class="m5fbok6pf"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="kykcxwb2s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bring-to-front"} {...others} />);
}

export default Component;
