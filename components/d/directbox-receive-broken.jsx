import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1_-zqhqi.css';
import '../../css/f/fv00kp75v.css';
import '../../css/b/bflvo6byv.css';
import '../../css/i/io406wv-b.css';
import '../../css/j/ja_-izb1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u1_-zqhqi"/><path class="fv00kp75v"/><path class="bflvo6byv"/><path class="io406wv-b"/><path class="ja_-izb1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-receive-broken"} {...others} />);
}

export default Component;
