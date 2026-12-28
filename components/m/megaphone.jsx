import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/twawg9m-b.css';
import '../../css/o/oz38vvbbx.css';
import '../../css/t/tpc4ort0u.css';
import '../../css/f/fkpkssb1f.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGcboFmcPY" clipPathUnits="userSpaceOnUse"><path class="twawg9m-b"/></clipPath></defs><path class="oz38vvbbx"/><g clip-path="url(#SVGcboFmcPY)"><path class="tpc4ort0u"/></g><path class="fkpkssb1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:megaphone"} {...others} />);
}

export default Component;
