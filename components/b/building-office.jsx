import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wklxaj4ch.css';
import '../../css/w/w9jzcvbvd.css';
import '../../css/e/e72e5ubvm.css';
import '../../css/w/w78goc--c.css';
import '../../css/d/d0h_smbuw.css';
import '../../css/b/b6w4vbb_h.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVG17maZJcH" clipPathUnits="userSpaceOnUse"><path class="wklxaj4ch"/></clipPath></defs><path class="w9jzcvbvd"/><path class="e72e5ubvm"/><path class="w78goc--c"/><path class="d0h_smbuw"/><g clip-path="url(#SVG17maZJcH)"><path class="b6w4vbb_h"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:building-office"} {...others} />);
}

export default Component;
