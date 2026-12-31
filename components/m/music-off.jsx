import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/ir_ux7bmk.css';
import '../../css/c/cb5gtrbmi.css';
import '../../css/x/xqzwmjbfg.css';
import '../../css/f/femse7bit.css';
import '../../css/q/qem-ynb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGcabklc1k" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ir_ux7bmk"/></mask></defs><g mask="url(#SVGcabklc1k)"><path class="cb5gtrbmi"/></g><g mask="url(#SVGcabklc1k)"><path class="xqzwmjbfg"/></g><g mask="url(#SVGcabklc1k)"><path class="femse7bit"/></g><path class="qem-ynb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:music-off"} {...others} />);
}

export default Component;
