import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/t/trn6cubek.css';
import '../../css/t/t1fyw0nvd.css';
import '../../css/m/m_cf4v7pc.css';
import '../../css/z/z1vgvob9c.css';
import '../../css/n/ngzxewf8z.css';
import '../../css/q/qhwgzk61c.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="trn6cubek"/><path class="t1fyw0nvd"/></g><path class="m_cf4v7pc"/><path class="z1vgvob9c"/><path class="ngzxewf8z"/><path class="qhwgzk61c"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-circle-duotone"} {...others} />);
}

export default Component;
