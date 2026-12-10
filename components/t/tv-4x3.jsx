import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h5yw41g4l.css';
import '../../css/t/tjlnwkawq.css';
import '../../css/y/ymljeobsu.css';
import '../../css/k/k_cydbosl.css';
import '../../css/u/ug9ja_b7x.css';
import '../../css/r/rohv827mh.css';
import '../../css/b/b-4su3blj.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="h5yw41g4l"/><path class="tjlnwkawq"/><path class="ymljeobsu"/><path class="k_cydbosl"/><path class="ug9ja_b7x"/><path class="rohv827mh"/><path class="b-4su3blj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tv-4x3"} {...others} />);
}

export default Component;
