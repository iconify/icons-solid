import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pm2gmdb-i.css';
import '../../css/w/w2cwf-bhy.css';
import '../../css/e/ei9p6dm1a.css';
import '../../css/b/bv3nnibho.css';
import '../../css/z/zqqdhabne.css';
import '../../css/s/srlckvbux.css';
import '../../css/q/q3ru_0nzb.css';
import '../../css/t/t_qtg3boe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pm2gmdb-i wm-a"/><path class="w2cwf-bhy wm-shine"/><path class="ei9p6dm1a wm-a"/><path class="bv3nnibho wm-a"/><path class="wm-a zqqdhabne"/><path class="srlckvbux wm-a"/><path class="q3ru_0nzb wm-k"/><path class="t_qtg3boe wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:toran"} {...others} />);
}

export default Component;
