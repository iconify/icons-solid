import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pp-ycybxj.css';
import '../../css/h/hu0sh1bsc.css';
import '../../css/w/w41opccwy.css';
import '../../css/t/tvz9xrbji.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="pp-ycybxj"/><path class="hu0sh1bsc"/><path class="w41opccwy"/><path class="tvz9xrbji"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:geometrikks"} {...others} />);
}

export default Component;
