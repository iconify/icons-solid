import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jel-nab3s.css';
import '../../css/e/evjzkmbjp.css';
import '../../css/t/tsm46dbwn.css';
import '../../css/s/sanvfibaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jel-nab3s"/><path class="evjzkmbjp"/><path class="tsm46dbwn"/><path class="sanvfibaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bomb"} {...others} />);
}

export default Component;
