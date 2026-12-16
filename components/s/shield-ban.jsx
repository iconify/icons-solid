import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iqahawbpo.css';
import '../../css/k/ktolee3nq.css';
import '../../css/d/d5lzylbcx.css';
import '../../css/c/caibe5mgr.css';
import '../../css/w/wp34xu9uc.css';
import '../../css/g/g2l-wubia.css';
import '../../css/c/cwcfrqv0d.css';
import '../../css/r/roea6sbfq.css';
import '../../css/c/cj_p3ev_w.css';
import '../../css/s/srd5akbjs.css';
import '../../css/n/n814lteil.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iqahawbpo wm-shadow"/><path class="ktolee3nq wm-k"/><path class="d5lzylbcx wm-k"/><path class="caibe5mgr wm-k"/><path class="wm-k wp34xu9uc"/><path class="g2l-wubia wm-k"/><path class="cwcfrqv0d wm-shine"/><path class="roea6sbfq wm-k"/><path class="cj_p3ev_w wm-k"/><path class="srd5akbjs wm-k"/><path class="n814lteil wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:shield-ban"} {...others} />);
}

export default Component;
