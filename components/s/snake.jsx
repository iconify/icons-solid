import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w9_s2g44r.css';
import '../../css/t/t3e5q5ntp.css';
import '../../css/x/xi9nrvs0a.css';
import '../../css/g/g63slib6w.css';
import '../../css/f/fnsx86bym.css';
import '../../css/r/rwks2lbpu.css';
import '../../css/h/hbq6bxb1h.css';
import '../../css/v/vh0yiccsz.css';
import '../../css/d/d-e1ipb6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w9_s2g44r wm-shadow"/><path class="t3e5q5ntp wm-shadow"/><path class="xi9nrvs0a"/><path class="g63slib6w"/><path class="fnsx86bym"/><path class="rwks2lbpu"/><path class="hbq6bxb1h wm-shine"/><path class="vh0yiccsz"/><path class="d-e1ipb6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:snake"} {...others} />);
}

export default Component;
