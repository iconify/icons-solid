import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/isoq6vd5u.css';
import '../../css/z/zw3tysbiw.css';
import '../../css/n/noi7xobhk.css';
import '../../css/x/xam7w1bza.css';
import '../../css/j/jz81_1_jh.css';
import '../../css/l/lgbxfvbyk.css';
import '../../css/s/sgfwubnfw.css';
import '../../css/r/r745tn08f.css';
import '../../css/o/o5tgxbcef.css';
import '../../css/h/hf7o8acbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="isoq6vd5u"/><path class="zw3tysbiw"/><path class="noi7xobhk"/><path class="xam7w1bza"/><path class="jz81_1_jh"/><path class="lgbxfvbyk"/><path class="sgfwubnfw"/><path class="r745tn08f"/><path class="o5tgxbcef"/><path class="hf7o8acbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:translate-outline"} {...others} />);
}

export default Component;
