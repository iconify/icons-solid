import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-xnbowl.css';
import '../../css/o/o-adl5s8d.css';
import '../../css/o/o0aaddeex.css';
import '../../css/o/og9yjoxlc.css';
import '../../css/p/pzef_iyep.css';
import '../../css/o/on_z-8b-m.css';
import '../../css/q/qcolvsbwi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="to-xnbowl wm-shadow"/><path class="o-adl5s8d wm-k"/><path class="o0aaddeex wm-k"/><path class="og9yjoxlc wm-k"/><path class="pzef_iyep wm-k"/><path class="on_z-8b-m wm-k"/><path class="qcolvsbwi wm-shine"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:arrow-right-left"} {...others} />);
}

export default Component;
