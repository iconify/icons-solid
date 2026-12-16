import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/b/baafay_5l.css';
import '../../css/f/f-l_x5jce.css';
import '../../css/j/jb2ys05qd.css';
import '../../css/s/s9k1a3b6r.css';
import '../../css/n/nkyykyctf.css';
import '../../css/s/ssoesfbxm.css';
import '../../css/j/j-nybcrpa.css';
import '../../css/e/ed-exmuhy.css';
import '../../css/e/ejgapr-9m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="baafay_5l wm-shadow"/><path class="f-l_x5jce"/><path class="jb2ys05qd"/><path class="s9k1a3b6r"/><path class="nkyykyctf"/><path class="ssoesfbxm wm-a"/><path class="j-nybcrpa wm-a"/><path class="ed-exmuhy wm-shine"/><path class="ejgapr-9m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:a-arrow-up"} {...others} />);
}

export default Component;
