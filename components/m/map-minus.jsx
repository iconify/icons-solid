import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/z/zzzc_066t.css';
import '../../css/q/q2u8qub4q.css';
import '../../css/t/tdjx1g8tb.css';
import '../../css/y/y9snn4bxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="zzzc_066t"/></g><g mask="url(#SVG4cLVzcXH)"><path class="q2u8qub4q"/></g><g mask="url(#SVG4cLVzcXH)"><path class="tdjx1g8tb"/></g><path class="y9snn4bxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-minus"} {...others} />);
}

export default Component;
