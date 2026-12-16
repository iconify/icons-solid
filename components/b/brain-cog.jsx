import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hezpd2bsy.css';
import '../../css/j/jen11yd2r.css';
import '../../css/o/okjyv6ero.css';
import '../../css/a/a4sl-4s6w.css';
import '../../css/d/d7t0a649y.css';
import '../../css/w/wqkr6pgbm.css';
import '../../css/d/dfqqs1b6k.css';
import '../../css/z/zzp5mkw_q.css';
import '../../css/t/tlm5x8c4j.css';
import '../../css/f/fgzy-4jmu.css';
import '../../css/u/ubw4fcc3l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hezpd2bsy wm-shadow"/><path class="jen11yd2r wm-k"/><path class="okjyv6ero wm-k"/><path class="a4sl-4s6w wm-k"/><path class="d7t0a649y wm-k"/><path class="wm-k wqkr6pgbm"/><path class="dfqqs1b6k wm-shine"/><path class="wm-k zzp5mkw_q"/><path class="tlm5x8c4j wm-a"/><path class="fgzy-4jmu wm-s"/><path class="ubw4fcc3l wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:brain-cog"} {...others} />);
}

export default Component;
