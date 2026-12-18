import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/m/mppjz4j7f.css';
import '../../css/s/sg-0zov0x.css';
import '../../css/n/nlkuqbbla.css';
import '../../css/a/a24-j4b0v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGf5yTSdTr" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="mppjz4j7f"/></mask></defs><g mask="url(#SVGf5yTSdTr)"><path class="sg-0zov0x"/></g><path class="nlkuqbbla"/><path class="a24-j4b0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pinned"} {...others} />);
}

export default Component;
