import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/liusdjbqj.css';
import '../../css/f/f8q6bciut.css';
import '../../css/v/v2xnrtxrr.css';
import '../../css/z/z5ox5jx9m.css';
import '../../css/m/ms7uavryw.css';
import '../../css/h/hkdj-_bfs.css';
import '../../css/m/ms2tk-bwm.css';
import '../../css/z/z7h6c9b0a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="liusdjbqj"/><path class="f8q6bciut"/><path class="v2xnrtxrr"/><path class="z5ox5jx9m"/><path class="ms7uavryw"/><path class="hkdj-_bfs"/><path class="ms2tk-bwm"/><path class="z7h6c9b0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smileys-twotone"} {...others} />);
}

export default Component;
