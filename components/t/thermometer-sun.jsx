import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kclh7lbmq.css';
import '../../css/h/h6px3wb0y.css';
import '../../css/e/ek-xbgusd.css';
import '../../css/k/kkp2awbzl.css';
import '../../css/m/mbpf3mbjo.css';
import '../../css/l/lokx-7tro.css';
import '../../css/y/y815gfbxz.css';
import '../../css/t/tskw6-4ab.css';
import '../../css/f/fsro0dbba.css';
import '../../css/h/h7vkvxbta.css';
import '../../css/s/s_pf-c2gu.css';
import '../../css/z/zgxxf4bvu.css';
import '../../css/g/glr581q3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kclh7lbmq"/><path class="h6px3wb0y"/><path class="ek-xbgusd"/><path class="kkp2awbzl"/><path class="mbpf3mbjo"/><path class="lokx-7tro"/><path class="y815gfbxz"/><path class="tskw6-4ab"/><path class="fsro0dbba"/><path class="h7vkvxbta"/><path class="s_pf-c2gu"/><path class="zgxxf4bvu"/><path class="glr581q3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:thermometer-sun"} {...others} />);
}

export default Component;
