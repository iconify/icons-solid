import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vsfpqq99q.css';
import '../../css/r/ra_ajbb9y.css';
import '../../css/z/zj-6almnk.css';
import '../../css/g/gjot33uql.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="vsfpqq99q"/><path class="ra_ajbb9y wm-shine"/><path class="wm-k zj-6almnk"/><path class="gjot33uql wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:snail"} {...others} />);
}

export default Component;
