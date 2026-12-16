import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m1xw3cctw.css';
import '../../css/x/xlrv-kqwx.css';
import '../../css/q/qwu89-bhs.css';
import '../../css/z/zq2t7bb_t.css';
import '../../css/l/ljcqhqfue.css';
import '../../css/y/ykqkt-bef.css';
import '../../css/w/wp0je7nov.css';
import '../../css/l/l9-rhbb3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="m1xw3cctw"/><path class="xlrv-kqwx"/><path class="qwu89-bhs wm-shine"/><path class="wm-k zq2t7bb_t"/><path class="ljcqhqfue wm-a"/><path class="ykqkt-bef"/><path class="wp0je7nov"/><path class="l9-rhbb3u wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:toolbox"} {...others} />);
}

export default Component;
