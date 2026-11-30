import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dfe-ccbyv.css';
import '../../css/v/v4-f9eblx.css';
import '../../css/k/k-944gbwm.css';
import '../../css/i/igry1hp8g.css';
import '../../css/t/tb1zwba-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMf4J7bOR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dfe-ccbyv"/><path class="v4-f9eblx"/></mask><g mask="url(#SVGMf4J7bOR)"><path class="k-944gbwm"/><path class="igry1hp8g"/></g><path class="tb1zwba-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brush-cleaning-filled"} {...others} />);
}

export default Component;
