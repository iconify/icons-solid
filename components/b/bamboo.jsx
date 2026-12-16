import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jmk_4d-xj.css';
import '../../css/u/up-nx_s3e.css';
import '../../css/v/v0t26fbkm.css';
import '../../css/z/zqrrdjx7v.css';
import '../../css/h/hwprzgb6l.css';
import '../../css/o/o_nua60gi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jmk_4d-xj"/><path class="up-nx_s3e wm-a"/><path class="v0t26fbkm wm-shine"/><path class="wm-a zqrrdjx7v"/><path class="hwprzgb6l wm-k"/><path class="o_nua60gi wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bamboo"} {...others} />);
}

export default Component;
