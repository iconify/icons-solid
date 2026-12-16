import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fl78u9b5f.css';
import '../../css/l/lqud0gbbu.css';
import '../../css/y/yepoq99ye.css';
import '../../css/w/w42hzxj6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fl78u9b5f"/><path class="lqud0gbbu wm-shine"/><path class="wm-k yepoq99ye"/><path class="w42hzxj6y wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:rocket"} {...others} />);
}

export default Component;
