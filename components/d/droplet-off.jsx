import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qeiiulbzq.css';
import '../../css/a/acgm0_9bq.css';
import '../../css/b/b5nuw8bpm.css';
import '../../css/t/t2bchjojc.css';
import '../../css/c/caeeo9s3u.css';
import '../../css/k/kisl4_qzy.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qeiiulbzq wm-shadow"/><path class="acgm0_9bq"/><path class="b5nuw8bpm"/><path class="t2bchjojc"/><path class="caeeo9s3u"/><path class="kisl4_qzy"/><path class="v0eyaibau wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:droplet-off"} {...others} />);
}

export default Component;
