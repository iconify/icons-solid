import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/m/m1hrdxbjb.css';
import '../../css/r/r_-rv49pj.css';
import '../../css/d/d85xr-b_d.css';
import '../../css/h/hqz22qb8c.css';
import '../../css/z/znnajic7d.css';
import '../../css/o/oszt1ybll.css';
import '../../css/i/irghi_bvd.css';
import '../../css/m/m_hjtrbjz.css';
import '../../css/h/hh6vb9mzz.css';
import '../../css/m/m-378mbil.css';
import '../../css/l/lk8u2qlnu.css';
import '../../css/l/lk62_ioct.css';
import '../../css/l/lili94k2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="m1hrdxbjb wm-shadow"/><path class="r_-rv49pj"/><path class="d85xr-b_d"/><path class="hqz22qb8c"/><path class="znnajic7d"/><path class="oszt1ybll"/><path class="irghi_bvd wm-a"/><path class="m_hjtrbjz wm-a"/><path class="hh6vb9mzz wm-a"/><path class="m-378mbil wm-a"/><path class="lk8u2qlnu wm-a"/><path class="lk62_ioct wm-shine"/><path class="lili94k2x wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:boxing-glove"} {...others} />);
}

export default Component;
