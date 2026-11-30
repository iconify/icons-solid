import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/ed8c4_kcv.css';
import '../../css/b/b7y9i5b_k.css';
import '../../css/d/d6k6yq7ez.css';
import '../../css/g/g3jrsuivb.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGH3SxGdSe" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ed8c4_kcv"/></mask></defs><g mask="url(#SVGH3SxGdSe)" transform="translate(-.664 -.664)scale(1.083)"><path class="b7y9i5b_k"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="d6k6yq7ez"/><path transform="translate(-.664 -.664)scale(1.083)" class="g3jrsuivb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:pen"} {...others} />);
}

export default Component;
