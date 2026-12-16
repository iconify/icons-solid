import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h-aypyb-r.css';
import '../../css/u/uljf2hhpn.css';
import '../../css/q/qnqnk2uao.css';
import '../../css/s/sse4gh3ew.css';
import '../../css/k/kcfbhqbqx.css';
import '../../css/t/t_l3bdb3u.css';
import '../../css/q/qikvdcbud.css';
import '../../css/p/pv9fq1bxa.css';
import '../../css/z/ztoppz5-t.css';
import '../../css/d/dkibenumc.css';
import '../../css/c/coe6krb5l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h-aypyb-r wm-shadow"/><path class="uljf2hhpn wm-k"/><path class="qnqnk2uao wm-k"/><path class="sse4gh3ew wm-k"/><path class="kcfbhqbqx wm-k"/><path class="t_l3bdb3u wm-k"/><path class="qikvdcbud wm-shine"/><path class="pv9fq1bxa wm-k"/><path class="wm-k ztoppz5-t"/><path class="dkibenumc wm-k"/><path class="coe6krb5l wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:contact-round"} {...others} />);
}

export default Component;
