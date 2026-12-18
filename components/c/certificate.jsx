import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/od9ozxo2q.css';
import '../../css/f/f64h1kbgb.css';
import '../../css/p/py7j7n0mq.css';
import '../../css/e/e12zghb2l.css';
import '../../css/b/b54itqbfk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="od9ozxo2q"/><path class="f64h1kbgb"/><path class="py7j7n0mq"/><path class="e12zghb2l"/><path class="b54itqbfk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:certificate"} {...others} />);
}

export default Component;
