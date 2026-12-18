import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/rnwkknbnk.css';
import '../../css/v/vsfxfgbhl.css';
import '../../css/e/ebxf2lbbp.css';
import '../../css/t/tulicpp7f.css';
import '../../css/f/fwwte1b3c.css';
import '../../css/d/dpyhh72cd.css';
import '../../css/h/hsu5chldw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGoibsnc6D" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="rnwkknbnk"/></mask></defs><g mask="url(#SVGoibsnc6D)"><path class="vsfxfgbhl"/></g><path class="ebxf2lbbp"/><path class="tulicpp7f"/><path class="fwwte1b3c"/><path class="dpyhh72cd"/><path class="hsu5chldw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pos-terminal"} {...others} />);
}

export default Component;
