import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tnl4nybox.css';
import '../../css/p/phhktey4g.css';
import '../../css/c/cz55fkbgi.css';
import '../../css/s/sm1f0acmo.css';
import '../../css/i/ikue9ebiw.css';
import '../../css/r/ribw8dbrl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGu02PHciZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tnl4nybox"/></mask><mask id="SVGMJoU2dYx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="phhktey4g"/></mask><g mask="url(#SVGu02PHciZ)"><path class="cz55fkbgi"/></g><path class="sm1f0acmo"/><g mask="url(#SVGMJoU2dYx)"><path class="ikue9ebiw"/></g><path class="ribw8dbrl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-arrow-out-down-right-filled"} {...others} />);
}

export default Component;
