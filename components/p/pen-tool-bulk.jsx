import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gz16p2-7w.css';
import '../../css/t/tpitbm5qz.css';
import '../../css/w/w76xmpyae.css';
import '../../css/d/dmvv8mbmr.css';
import '../../css/k/kk6at7neb.css';
import '../../css/t/t0hinhutj.css';
import '../../css/w/wwwcdtbid.css';
import '../../css/c/cn95vy4he.css';
import '../../css/s/sdgxxlbsx.css';
import '../../css/z/z0opnzbhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gz16p2-7w"/><path class="tpitbm5qz"/><path class="w76xmpyae"/><path class="dmvv8mbmr"/><path class="kk6at7neb"/><path class="t0hinhutj"/><path clip-rule="evenodd" class="wwwcdtbid"/><path clip-rule="evenodd" class="cn95vy4he"/><path class="sdgxxlbsx"/><path class="z0opnzbhq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-tool-bulk"} {...others} />);
}

export default Component;
