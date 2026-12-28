import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/ma8j-bczz.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/w/w1a9skbdu.css';
import '../../css/l/le4_ebbzx.css';
import '../../css/p/plahtoban.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ma8j-bczz"/><path class="f8yvg6fch"/><path class="w1a9skbdu"/><path class="le4_ebbzx"/><path class="plahtoban"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jo-1x1"} {...others} />);
}

export default Component;
