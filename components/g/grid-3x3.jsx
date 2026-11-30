import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/llik43jna.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/x/x69zsnbyv.css';
import '../../css/x/xor-35bdw.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGDOwZnKHE" clipPathUnits="userSpaceOnUse"><path class="llik43jna"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><g clip-path="url(#SVGDOwZnKHE)" transform="translate(-.664 -.664)scale(1.083)"><path class="x69zsnbyv"/></g><g clip-path="url(#SVGDOwZnKHE)" transform="translate(-.664 -.664)scale(1.083)"><path class="xor-35bdw"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:grid-3x3"} {...others} />);
}

export default Component;
