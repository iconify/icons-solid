import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yx2v-gg6p.css';
import '../../css/c/cp96bxbpw.css';
import '../../css/y/y4si-8tro.css';
import '../../css/j/ja5wvwn1j.css';
import '../../css/m/m-o9l44kr.css';
import '../../css/m/mdo9t2biz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yx2v-gg6p"/><path class="cp96bxbpw"/><path class="y4si-8tro"/><path class="ja5wvwn1j"/><path class="m-o9l44kr"/><path class="mdo9t2biz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-broken"} {...others} />);
}

export default Component;
