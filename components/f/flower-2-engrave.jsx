import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zz8cv9b4v.css';
import '../../css/g/gc2lzw6dv.css';
import '../../css/q/qd8r6exmq.css';
import '../../css/z/zxmiv_o7q.css';
import '../../css/j/jce7csj1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k zz8cv9b4v"/><path class="gc2lzw6dv wm-a"/><path class="qd8r6exmq wm-shadow"/><path class="wm-k zxmiv_o7q"/><path class="jce7csj1s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flower-2-engrave"} {...others} />);
}

export default Component;
