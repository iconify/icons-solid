import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/q/qovquachp.css';
import '../../css/o/og--f10zv.css';
import '../../css/a/adokql-db.css';
import '../../css/n/n6lnu-b-s.css';
import '../../css/j/j1_v2vc_s.css';
import '../../css/q/qem-ynb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGXyQ7ccma" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="qovquachp"/></mask></defs><g mask="url(#SVGXyQ7ccma)"><path class="og--f10zv"/></g><g mask="url(#SVGXyQ7ccma)"><path class="adokql-db"/></g><g mask="url(#SVGXyQ7ccma)"><path class="n6lnu-b-s"/></g><g mask="url(#SVGXyQ7ccma)"><path class="j1_v2vc_s"/></g><path class="qem-ynb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ev-charger-off"} {...others} />);
}

export default Component;
