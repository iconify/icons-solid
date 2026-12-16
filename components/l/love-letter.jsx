import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/awz2ckbxc.css';
import '../../css/w/wj6rrnm-u.css';
import '../../css/b/bk1wqebin.css';
import '../../css/w/w3w4ig0or.css';
import '../../css/b/bkkzz0bvy.css';
import '../../css/q/qguahoeoh.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="awz2ckbxc"/><path class="wj6rrnm-u"/><path class="bk1wqebin wm-shine"/><path class="w3w4ig0or wm-k"/><path class="bkkzz0bvy wm-a"/><path class="qguahoeoh wm-s"/><path class="vjr8b9jwh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:love-letter"} {...others} />);
}

export default Component;
