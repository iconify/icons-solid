import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n_u097byu.css';
import '../../css/y/ymjulj-2o.css';
import '../../css/y/ynv408bht.css';
import '../../css/l/l4_md1bob.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="n_u097byu"/><path class="wm-shine ymjulj-2o"/><path class="wm-k ynv408bht"/><path class="l4_md1bob wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hand-helping"} {...others} />);
}

export default Component;
