import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/l/l-pfd6bgv.css';
import '../../css/o/ogmv-41df.css';
import '../../css/e/ec72px6lo.css';
import '../../css/b/by1dqpbds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="l-pfd6bgv"/></g><g mask="url(#SVG4cLVzcXH)"><path class="ogmv-41df"/></g><g mask="url(#SVG4cLVzcXH)"><path class="ec72px6lo"/></g><path class="by1dqpbds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-minus"} {...others} />);
}

export default Component;
