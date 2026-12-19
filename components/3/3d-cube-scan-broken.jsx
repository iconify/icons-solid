import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzp2ubbtv.css';
import '../../css/d/d633tc44i.css';
import '../../css/i/igqwbfrss.css';
import '../../css/a/ay2589b5f.css';
import '../../css/t/tmxsr7y-b.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/r/rx479abtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gzp2ubbtv"/><path class="d633tc44i"/><path class="igqwbfrss"/><path class="ay2589b5f"/><path class="tmxsr7y-b"/><path class="cqm35ob4n"/><path class="rx479abtn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-cube-scan-broken"} {...others} />);
}

export default Component;
