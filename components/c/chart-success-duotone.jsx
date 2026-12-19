import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fkutsabcq.css';
import '../../css/d/dz4wcea5p.css';
import '../../css/v/vvun_rbfi.css';
import '../../css/n/nrlzwbbeb.css';
import '../../css/t/tyg_d6lpu.css';
import '../../css/q/querl4joh.css';
import '../../css/q/qvhk059-m.css';
import '../../css/u/uofw_mb7c.css';
import '../../css/g/gebpch2am.css';
import '../../css/z/zl7gb0bmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fkutsabcq"/><path class="dz4wcea5p"/><path class="vvun_rbfi"/><path class="nrlzwbbeb"/><path class="tyg_d6lpu"/></g><path class="querl4joh"/><path class="querl4joh"/><path class="querl4joh"/><path class="qvhk059-m"/><path class="uofw_mb7c"/><path class="gebpch2am"/><path class="zl7gb0bmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-success-duotone"} {...others} />);
}

export default Component;
