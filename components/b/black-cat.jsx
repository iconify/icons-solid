import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/frqvhkbha.css';
import '../../css/n/nr6ffbs8k.css';
import '../../css/t/t_ol7lbum.css';
import '../../css/d/dchkrhbxv.css';
import '../../css/e/e794yds4l.css';
import '../../css/x/xjmredb0m.css';
import '../../css/q/qfqftacbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="frqvhkbha"/><path class="nr6ffbs8k"/><path class="t_ol7lbum wm-shine"/><path class="dchkrhbxv wm-k"/><path class="e794yds4l wm-a"/><path class="xjmredb0m"/><path class="qfqftacbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:black-cat"} {...others} />);
}

export default Component;
