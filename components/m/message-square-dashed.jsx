import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yo64h8bxp.css';
import '../../css/a/apxsnbbsb.css';
import '../../css/q/qporrkr1s.css';
import '../../css/z/zbqxfjuri.css';
import '../../css/h/honf_nbli.css';
import '../../css/d/d6p199iap.css';
import '../../css/y/ytpk3zext.css';
import '../../css/v/vfuvys0qi.css';
import '../../css/w/wxisewbtz.css';
import '../../css/g/gh4ic85_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yo64h8bxp"/><path class="apxsnbbsb"/><path class="qporrkr1s"/><path class="zbqxfjuri"/><path class="honf_nbli"/><path class="d6p199iap"/><path class="ytpk3zext"/><path class="vfuvys0qi"/><path class="wxisewbtz"/><path class="gh4ic85_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-square-dashed"} {...others} />);
}

export default Component;
